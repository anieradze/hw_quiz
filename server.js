const express = require('express')
const server = express()
const port = 3000

server.use(express.json());

server.use((req, res, next) => {
    console.log('Time:', Date.now());
    console.log('Method:', req.method);
    console.log('URL:', req.url); next();
    next();
});

function  checkApiKey(req, res, next) {
    const apiKey = req.query.api_key;

    if(apiKey === "bank-secret-123") {
        next();
    }else{
        res.status(404).send("აკრძალულია: არასწორი გასაღები");
    }
}

function validateTransaction(req,res,next){
    const{ Touser, amount} = req.body;
    if(amount <= 0){
        return res.status(400).send("თანხა უნდა იყოს დადებითი!");
    }
    if(!Touser){
        return res.status(400).send("ადრესატი უცნობია!")
    }
    next();
}

server.post('/transfer', checkApiKey, validateTransaction, (req, res) => {
    res.json({
        status: "success",
        message: "თანხა გადარიცხულია წარმატებით!"
    });
});

server.use((req, res) => {
    res.status(404).send("გვერდი ვერ მოიძებნა 🤷‍♂️");
});

server.get('/', (req, res) => {
    res.send('Hello World!')
})

server.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
