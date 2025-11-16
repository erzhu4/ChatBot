import config from '../services/configService.js';
import parsingService from '../services/ollamaParsingService.js';
import axios from 'axios';
import MarkdownIt from "markdown-it";

export class OllamaBot {
    name;
    model;
    systemPrompt;
    chatUrl = config.chatUrl;
    generateUrl = config.generateUrl;
    context = [];
    lastParsedText = '';
    markdown = new MarkdownIt();
    isTyping = false;
    // styling options
    nameColor = null;
    backgroundColor = null;
    responseColor = null;

    constructor(options = {}){
        console.log("new Bot", options);
        this.model = options.model || config.model;
        this.systemPrompt = options.systemPrompt;
        this.name = options.name ? options.name : 'Bot' + Math.random() * 10000;
        // styling options
        this.nameColor = options.nameColor;
        this.backgroundColor = options.backgroundColor;
        this.responseColor = options.responseColor;
    }

    async respondToMessage(message, refObject = {}){
        this.isTyping = true;
        let response = await this.generateRequest(message, refObject);
        this.isTyping = false;
        return response;
    }

    async generateRequest(prompt, refObject){
        let data = {
            "model": this.model,
            "prompt": prompt,
            "context": this.context
        };

        if (this.systemPrompt){
            data.system = config.systemPromptDelimiter + ' ' + this.systemPrompt;
        }

        let response = await axios({
            url: this.generateUrl,
            data: data,
            method: 'POST',
            onDownloadProgress: progressEvent => {
                const xhr = progressEvent.event.target;
                const { responseText } = xhr;
                this.lastParsedText = refObject.responseText = parsingService.parseOllamaGenerateStreamResponse(responseText);
                if (refObject.progressCallBack){
                    refObject.progressCallBack();
                }
            }
        });
        this.lastParsedText = refObject.responseText = parsingService.parseOllamaGenerateResponse(response);
        this.context = parsingService.getContextFromResponse(response);
        return this.lastParsedText;
    }
}