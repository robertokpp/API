import http, { request } from "node:http"
const server = http.createServer((request, response) => {
 return response.end("Hello world")
})

server.listen(3333)