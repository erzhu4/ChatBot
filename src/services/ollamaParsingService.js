import configService from "./configService";

export default {
    parseOllamaChatResponse(response){
        let errors = [];
        let result = '';
        try {
            let rawData = response.data;
            let tokenChunks = rawData.split('\n');
            tokenChunks.forEach(str => {
                var el = null;
                el = JSON.parse(str);
                if (el && el.message){
                    result += el.message.content;
                }
            });
        } catch (e) {
            console.log(e)
            errors.push('*');
        }
        return result;
    },

    parseOllamaGenerateResponse(response){
        let errors = [];
        let result = '';
        try {
            let rawData = response.data;
            let tokenChunks = rawData.split('\n');
            for (let i = 0; i<tokenChunks.length; i++){
                let str = tokenChunks[i];
                var el = null;
                el = JSON.parse(str);
                if (el && el.response){
                    if (el.response.indexOf(configService.systemPromptDelimiter) != -1){
                        console.log("break!!!");
                        break;
                    }
                    result += el.response;
                }
            }
        } catch (e) {
            console.log(e)
            errors.push('*');
        }
        return result;
    },

    parseOllamaGenerateStreamResponse(response){
        let errors = [];
        let result = '';
        try {
            let tokenChunks = response.split('\n');
            for (let i = 0; i<tokenChunks.length; i++){
                let str = tokenChunks[i];
                var el = null;
                el = JSON.parse(str);
                if (el && el.response){
                    if (el.response.indexOf(configService.systemPromptDelimiter) != -1){
                        console.log("break!!!");
                        break;
                    }
                    result += el.response;
                }
            }
        } catch (e) {
            // console.log(e)
            errors.push('*');
        }
        return result;
    },

    parseOllamaChatStreamResponse(response){
        let errors = [];
        let result = '';
        try {
            let tokenChunks = response.split('\n');
            tokenChunks.forEach(str => {
                var el = null;
                el = JSON.parse(str);
                if (el && el.message){
                    result += el.message.content;
                }
            });
        } catch (e) {
            // console.log(e)
            errors.push('*');
        }
        return result;
    },

    getContextFromResponse(response){
        console.log(response);
        let result = [];
        try {
            let split = response.data.split('\n');
            let target = split[split.length - 2];
            let parsed = JSON.parse(target);
            if (parsed.context){
                result = parsed.context
            }
            console.log("target", parsed);
        } catch (e) {
            console.log(e)
            errors.push('*');
        }
        return result;
    }
}