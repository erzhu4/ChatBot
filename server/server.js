const express = require('express');
const app = express();
const path = require('path');
const http = require('http');
const bodyParser = require('body-parser');
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, '../dist')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.post('/prompt', (req, res) => {
    console.log("/prompt hit", req.body);
    let userInput = req.body.data;
    res.status(200).send('prompt');
});

const server = http.createServer(app);
server.timeout = 600000;

const serve = server.listen(3000, () => {
    serve.keepAliveTimeout = 0;
    console.log("serving!!!");
});