const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001
const path = require('path');
const { Socket } = require('socket.io');

const server =app.listen(PORT,()=> console.log(`your server is running on this port ${PORT}`));
const io = require('socket.io')(server)


app.use(express.static(path.join(__dirname,'public')));
const socketsConnected = new Set();
io.on('connection',onConnected)


function onConnected(socket){
    console.log("socketid",socket.id);
socketsConnected.add(socket.id);
io.emit('clients-total',socketsConnected.size);

socket.on('disconnect',()=>{
    console.log('socket disconnected',socket.id);
    socketsConnected.delete(socket.id);
    io.emit('clients-total',socketsConnected.size);
})
socket.on('message',(data)=>{
    console.log("datain backend",data);
    socket.broadcast.emit('chat-message',data);
})

socket.on('feedback',(data)=>{
    console.log("data",data);
    socket.broadcast.emit('feedback',data)
})
    
}
