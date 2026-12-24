import http from  "node:http"


const shoes = [
    {
        "name" :"bata",
        "price" : "57585"
    },
    {
        "name" :"flite",
        "price" : "5785"
    },
    {
        "name" :"relaxo",
        "price" : "5766"
    },
    {
        "name" :"bata",
        "price" : "969"
    }
]
 const server = http.createServer((req , res)=>{
    console.log("http method ", req.method);
    console.log("hii , hello");
    // res.end("hii server is up")/
    let url = req.url
    if(url === "/shoes"){
            res.setHeader("content-type" , "application/json")

      res.end(JSON.stringify(shoes));
    }else{
        res.end("<h1>not found  <h1/>")
    }
    // console.log(req.url);
    // res.setHeader("content-type" , "application/json")
    // res.end(JSON.stringify({"name" :"aditya" , "age" : "15"}))
 }) // returns a new insetence of server

 server.listen(3000 , ()=>{
    console.log("server started on " , 3000);
 })