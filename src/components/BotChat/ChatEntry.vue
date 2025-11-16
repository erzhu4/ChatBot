<script>
    export default {
        props: ['entry']
    }
</script>

<template>
    <div class="chat-entry-container" :style="{'background-color': entry.backgroundColor || '#FFFFFF'}">
        <div :style="{color: entry.nameColor || '#000000', responseColor: entry.responseColor || '#000000'}" 
        style="font-weight:bold;">{{ entry.name }}</div>
        <div class="chat-entry-body">{{ entry.responseText }}</div>
    </div>
</template>

<style>
    .chat-entry-container {
        border-radius: 4px;
        padding: 10px 20px;
        margin: 15px 0px;
    }

    .chat-entry-body{
        font-size: 13px;
    }
</style>