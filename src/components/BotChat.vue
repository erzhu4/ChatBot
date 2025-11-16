<script>
    import { OllamaBot } from '../classes/ollamaBot.js';
    import ChatEntry from './BotChat/ChatEntry.vue';

    export default {

        components: { ChatEntry },

        data() {
            return {
                started: false,
                paused: false,
                initialPrompt: "Hi",
                currentBot: null,
                entries: [],
                currentEntry: null,
                bot1: null,
                bot2: null
            }
        },

        methods: {
            async sleep(ms) {
                return new Promise(resolve => setTimeout(resolve, ms));
            },

            pauseResume(){
                this.paused = !this.paused;
            },

            async start(){
                console.log('start!!!');
                this.started = true;
                this.currentBot = this.bot1;
                var otherBot = this.bot2;
                var lastResponse = this.initialPrompt;
                while (true){
                    if (this.entries.length > 8){
                        this.entries.shift();
                    }
                    this.currentEntry = {
                        name: this.currentBot.name,
                        responseText: '',
                        nameColor: this.currentBot.nameColor,
                        backgroundColor: this.currentBot.backgroundColor,
                        progressCallBack: () => {
                            var element = document.getElementById("chatContainer");
                            element.scrollTop = element.scrollHeight;
                        }
                    };
                    lastResponse = await this.currentBot.respondToMessage(lastResponse, this.currentEntry);
                    this.currentEntry.responseText = lastResponse;
                    this.entries.push(this.currentEntry);
                    this.currentEntry = null;
                    // switch the bots
                    let temp = this.currentBot;
                    this.currentBot = otherBot;
                    otherBot = temp;
                    await this.sleep(3000);
                    while(this.paused){
                        await this.sleep(100);
                    }
                }
            }
        },

        mounted() {
            this.bot1 = new OllamaBot({
                name: 'Bot1',
                model: 'mod1',
                nameColor: '#3477eb',
                systemPrompt: "You are a happy person. Respond with positive vibes.",
                backgroundColor: '#c4db97'
            });
            this.bot2 = new OllamaBot({
                name: 'Bot2', 
                model: 'mod2',
                systemPrompt: "You are angry. Respond as if you are very angry. Use insulting and mean words.",
                nameColor: '#f50707',
                backgroundColor: '#f2e9e9'
            });
        }
    }
</script>

<template>
    <div v-if="!started">
        <label>Enter Initial Prompt</label>
        <textarea class="text-input" v-model="initialPrompt"></textarea>
        <button class="submit-button" v-on:click="start">start</button>
    </div>
    <div v-if="started">
        <button class="submit-button" v-on:click="pauseResume">{{ paused ? 'Resume' : 'Pause' }}</button>
    </div>
    <div class="chat-container" id="chatContainer">
        <ChatEntry v-for="entry in entries" :entry=entry></ChatEntry>
        <ChatEntry v-if="currentEntry" :entry=currentEntry></ChatEntry>
        <div style="height:50px;text-align:center;">{{ paused ? '*paused*' : '' }}</div>
    </div>
</template>

<style>
    .submit-button{
        margin: auto;
        width: 50%;
    }

    .chat-container {
        height: 600px;
        width: 100%;
        overflow: auto;
        border: black 1px solid;
    }
</style>