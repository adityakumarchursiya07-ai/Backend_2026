import http from "node:http";
 
const server = http.createServer((req , res)=>{
    console.log("HTTP method " , req.method);
    console.log("hii");
    res.end("hii this is my first server")
});

server.listen(3000 ,()=>{
    console.log("server satrted");
})