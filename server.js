import http from "http";

// const server = http.createServer((req, res)=>{
//     res.writeHead(200, {
//         "Content-Type": "text/plain"
//     });
//     res.end("Hello Bro, Server is Running!")
// });

// const PORT = process.env.PORT || 3000;

// server.listen(PORT, "0.0.0.0", ()=>{
//     console.log(`Server is running on port ${PORT}`)
// })

const server = http.createServer((req, res)=>{
    if(req.url === "/health"){
        res.writeHead(200, {"Content-Type": "application/json"});

        res.end(JSON.stringify({status: "ok"}));
        return;
    }
    res.writeHead(200, {"Content-Type": "text/plain"});
    res.end("Hello Bro, Server is Running!")
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, "0.0.0.0", ()=>{
    console.log(`Server is running on port ${PORT}`)
})