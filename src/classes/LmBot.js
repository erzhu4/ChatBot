import config from '../services/configService.js';
import parsingService from '../services/ollamaParsingService.js';
import axios from 'axios';
import MarkdownIt from "markdown-it";

export class LmBot {
    name;
    temperature;
    systemPrompt;
    chatUrl = 'http://localhost:11434/v1/chat/completions';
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
        this.systemPrompt = options.systemPrompt;
        this.name = options.name ? options.name : 'Bot' + Math.random() * 10000;
        this.temperature = options.temperature ? options.temperature : 1;
        // styling options
        this.nameColor = options.nameColor;
        this.backgroundColor = options.backgroundColor;
        this.responseColor = options.responseColor;
        if (this.systemPrompt){
            this.context.push({ "role": "system", "content": this.systemPrompt });
        }
    }

    async respondToMessage(message, refObject = {}){
        this.isTyping = true;
        let response = await this.streamRequest(message, refObject);
        this.isTyping = false;
        return response;
    }

    async streamRequest(prompt, refObject){
        this.context.push({ "role": "user", "content": prompt });
        let data = { 
            "messages": this.context, 
            "temperature": this.temperature, 
            "max_tokens": -1,
            "stream": true
        }
        let response = await axios({
            url: this.chatUrl,
            data: data,
            method: 'POST',
            onDownloadProgress: progressEvent => {
                const xhr = progressEvent.event.target;
                const { responseText } = xhr;
                this.lastParsedText = parsingService.parseLmStudioStreamChatResponse(responseText);
                refObject.responseText = this.lastParsedText;
                if (refObject.progressCallBack){
                    refObject.progressCallBack();
                }
            }
        });
        if (this.lastParsedText.length == 0){
            console.log("SOMETHING WENT WRONG")
            return "";
        }
        this.context.push({ "role": "assistant", "content": this.lastParsedText });
        return this.lastParsedText;
    }
}