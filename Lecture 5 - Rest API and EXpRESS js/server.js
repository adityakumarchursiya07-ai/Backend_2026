import express from "express";



const server = express();


server.get("/", (req, res) => {
    res.end("hello this is my first exprss server");
})
server.get("/users", (req, res) => {
    res.json({ "name": "Aditya", "Age": 18 });
})

server.listen(3000, () => {
    console.log("server is started ");
})