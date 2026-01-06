import http from "http";
import { add } from "./scripts/module.js";

const port = 5000;

// this is a function of add method
console.log(add(1, 2));
// this is http server
const server = http.createServer((req, res) => {
    res.end("Hello world");
})

// here we start a server on port 5000
server.listen(port, () => {
    console.log("Server is running http://localhost:5000")
});
