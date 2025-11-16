import streamlit as st
import requests
import json

OLLAMA_GENERATE_URL = 'http://localhost:11434/api/generate'
OLLAMA_CHAT_URL = 'http://localhost:11434/api/chat'

# upload pdf files
st.header("my chat bot")

# get the question from user
user_question = st.text_input("Type your question here.")

# Send question to ollama
if user_question:
    st.write("Getting response......")
    request_data_json = {
        "model": "llama2",
        "messages": [
            { "role": "user", "content": user_question }
        ]
    }
    response = requests.post(OLLAMA_CHAT_URL, json=request_data_json)
    raw = response.content
    json_value = raw.decode('utf8').replace("'", '"')
    message_portion = json_value.split(',"done_reason":"stop"')[0]
    chunks = message_portion.split(',"done"')
    # do crazy shit to parse out the crappy response
    displayText = ''
    errors = ''
    for c in chunks:
        actual_message = c.split('"message":')[1]
        if actual_message:
            try:
                obj = json.loads(actual_message)
            except:
                errors += actual_message
            displayText += obj['content']
    st.write(displayText)
    st.write(errors)
    st.write('-----------------------------------------------------------------------------')
    st.write(json_value)

# out put result