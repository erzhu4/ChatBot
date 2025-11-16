import configService from "./configService";

export default {
    parseLmStudioChatResponse(response){
        let errors = [];
        let result = '';
        try {
            let rawData = response.data;
            console.log('raw', rawData)
            let responseText = rawData.choices[0].message.content;
            result = responseText;
        } catch (e) {
            console.log(e);
        }
        return result;
    },

    parseLmStudioStreamChatResponse(streamData){
        let errors = [];
        let result = '';
        let splitStringArr = streamData.split("data: ");
        // console.log('stream ob', splitString);
        splitStringArr.forEach(str => {
            try {
                let parsedObj = JSON.parse(str);
                let text = parsedObj.choices[0].delta.content;
                if (text){
                    result += text;
                }
            } catch (e) {
                console.log(e);
                console.log("derppped");
            }
        });
        return result;
    }
}