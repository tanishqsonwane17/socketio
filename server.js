const express = require('express')
const app = express()
const {Server} = require('socket.io')
const http = require('http')
const httpServer = http.createServer(app)

const io = new Server(httpServer)

io.on('connection',(socket)=>{
    console.log('a user connected')
      

    socket.on('disconnect',()=>{
        console.log('a user disconnected')
    })
})

httpServer.listen(3000,()=>{
    console.log('server is running on port 3000')
})