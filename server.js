// console.log("Hello");

const http=require("http");
const server =http.createServer((req,res)=>{
    res.write("hello boss welocme to node.js");
    res.end();
    res.writeHead(200,{"Context-Type":"text/html"});
    res.end("Hello Boss welcome to node.js");

});

let port =5000;

server.listen(port ,()=>{
    console.log(`server is running on http://localhost:${port}`);
    
});

