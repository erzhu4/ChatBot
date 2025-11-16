<script>
  import Chat from './components/Chat.vue';
  import BotChat from './components/BotChat.vue';
  import UIGenerator from './components/UIGenerator.vue';

  export default {
    components: { Chat, BotChat, UIGenerator },
    data() {
      return {
        page: 'chat'
      }
    },

    methods: {
      goToPage(page) {
        this.page = page;
      }
    },

    mounted() {
    }
  }
</script>

<template>
  <div class="app-header">
    <div style="width: 100%;">
      <button v-on:click="goToPage('chat')">Chat With Bot</button>
      <button v-on:click="goToPage('bots')">Bots Chat</button>
      <button v-on:click="goToPage('ui')">UI Generator</button>
    </div>
  </div>
  <div class="app-container">
    <Chat v-if="page=='chat'"></Chat>
    <BotChat v-if="page=='bots'"></BotChat>
    <UIGenerator v-if="page=='ui'"></UIGenerator>
  </div>
</template>

<style>
  .app-container {
    width: 100%;
  }
</style>