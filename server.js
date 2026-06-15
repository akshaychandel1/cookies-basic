const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser());

app.get('/', (req, res)=>{
    res.send('Hello World');
})

app.get('/cookie', (req, res)=>{
    res.cookie('name', 'Akshay', {
        maxAge : 6000, 
        httpOnly: true,
        secure: true
    });
    res.send('Cookie Set');
})

app.get('/get-cookie', (req, res)=>{
    // console.log(req.cookies);
    // res.send('Cookie Retrieved');
    // const rawCookies = req.headers.cookie;
    // res.send('Cookie Retrieved' + rawCookies);
    const parsedCookies = req.cookies;
    console.log(parsedCookies);
    res.send('Cookie Retrieved: ' + JSON.stringify(parsedCookies));
    // res.send(typeof parsedCookies)
   

})

app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
})