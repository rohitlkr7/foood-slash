const express =require('express');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res)=>{
    res.send('Welcome to Food Slash API');
})

module.exports =app;