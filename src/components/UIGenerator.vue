<script>
    import { OllamaBot } from '../classes/ollamaBot.js';
    import { LmBot } from '../classes/LmBot.js';
    import ChatEntry from './BotChat/ChatEntry.vue';
    import MarkdownIt from "markdown-it";
    import Test from "./test/test.vue";

    export default {
        components: { ChatEntry: ChatEntry, Test },
        data() {
            return {
                markdown: new MarkdownIt(),
                userPrompt: '',
                displayObject: {
                    name: 'Bot',
                    responseText: ''
                },
                bot: null,
                isDisabled: false,
                displayRaw: false
            }
        },

        methods: {
            clearPrompt(){
                this.messagePrompt = '';
            },

            async generateRequest(){
                this.isDisabled = true;
                let response = await this.bot.respondToMessage(this.userPrompt, this.displayObject);
                console.log("END!!!!: ", response);
                // this.displayObject.responseText = this.bot.lastParsedText;
                console.log(this.displayObject);
                this.isDisabled = false;
            },
            toggleRaw(){
                this.displayRaw = !this.displayRaw;
            }
        },

        mounted() {
            // this.bot = new OllamaBot({
            //     name: 'Code Bot',
            //     model: "codellama",
            //     temperature: 0.3,
            //     systemPrompt: `
            //                 You're a frontend web developer that specializes in tailwindcss.
            //                 Given a description or an image, generate HTML with tailwindcss. You should support
            //                 both dark and light mode. It should render nicely on desktop, tablet, and mobile.
            //                 Keep your responses concise and just return HTML that would appear in the <body>
            //                 no need for <head> or <body>. Use placehold.co for placeholder images. If the user asks for
            //                 interactivity, use modern ES6 javascript and native browser apis to handle events.
            //                 Do not generate SVG's, instead use an image tag with an alt attribute of the same
            //                 descriptive name, i.e.: <img aria-hidden="true" alt="check" src="/icons/check.svg" />`
            // });
            this.bot = new LmBot({
                name: 'Code Bot',
                temperature: 0.3,
                systemPrompt: "You only respond with code. Do not include any other description outside of the code."
            });
        }
    }
</script>

<template>
    <label>Describe the UI</label>
    <textarea class="text-input" v-model="userPrompt"></textarea>
    <br>
    {{ userPrompt }}
    <br>
    <br>
    <button class="submit-button" :disabled="isDisabled" v-on:click="generateRequest">Generate Response</button>
    <button class="submit-button" v-on:click="toggleRaw">Toggle Code</button>
    <br>
     <div class="ui-container" v-if="!displayRaw">
        <div v-html="displayObject.responseText"></div>
    </div>
     <div v-if="displayRaw" v-html="markdown.render(displayObject.responseText)"></div>

     Test the component below-------
     <!-- <Test></Test> -->
</template>

<style>
    .display-container {
        padding: 15px;
    }
    .text-input {
        width:100%;
    }
    .submit-button{
        margin: auto;
        width: 50%;
    }
    .ui-container {
        border: 1px solid black;
        width: 100%;
        height: 500px;
        overflow: scroll;
    }
</style>