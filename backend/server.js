const io = require('socket.io')(3000, { cors: { origin: "*" } });
io.on('connection', (socket) => {
    socket.on('send_command', (data) => {
        socket.broadcast.emit('receive_command', data);
    });
});

