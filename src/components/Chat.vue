<script>
    import { OllamaBot } from '../classes/ollamaBot.js';
    import { LmBot } from '../classes/LmBot.js';
    import ChatEntry from './BotChat/ChatEntry.vue';
    import MarkdownIt from "markdown-it";

    export default {
        components: { ChatEntry: ChatEntry },
        data() {
            return {
                markdown: new MarkdownIt(),
                userPrompt: '',
                currentEntry: null,
                entries: [],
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
                this.entries.push({
                    name: 'Me',
                    responseText: JSON.parse(JSON.stringify(this.userPrompt))
                })
                this.isDisabled = true;
                this.currentEntry = {
                    name: 'Bot',
                    responseText: ''
                };
                // var entry = {
                //     name: 'Bot',
                //     responseText: ''
                // }
                let response = await this.bot.respondToMessage(this.userPrompt, this.currentEntry);
                this.currentEntry.responseText = response;
                this.entries.push(this.currentEntry);
                this.currentEntry = null;
                console.log("END!!!!: ", response);
                // console.log('entry?',entry);
                // this.entries.push(entry);
                this.isDisabled = false;
            },
            toggleRaw(){
                this.displayRaw = !this.displayRaw;
            }
        },

        mounted() {
            // this.bot = new OllamaBot({
            //     name: 'Bot2', 
            //     model: 'mix1',
            //     systemPrompt: "When responding with HTML, use HTML rather than Markdown highlight key phrases in bold"
            // });
            this.bot = new OllamaBot({
                // name: 'LMStudioBot'  
                name: 'OllamaBot'
            });
        }
    }
</script>

<template>
    <h2>Chat Component</h2>
    <br>
    <ChatEntry v-for="entry in entries" :entry=entry></ChatEntry>
    <ChatEntry v-if="currentEntry" :entry=currentEntry></ChatEntry>
    <label>Say Something</label>
    <textarea class="text-input" v-model="userPrompt"></textarea>
    <br>
    <br>
    <button class="submit-button" :disabled="isDisabled" v-on:click="generateRequest">Generate Response</button>
    <button class="submit-button" v-on:click="toggleRaw">Toggle Raw</button>
    <br>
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
</style>