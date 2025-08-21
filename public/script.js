const chatWindow = $('#chat-window');
const chatForm = $('#chat-form');
const chatInput = $('#chat-input');
const chatSubmit = $('#chat-submit');
const nameInput = $('#name-input');
const nameBtn = $('#name-button');
const roomInput = $('#room-input');
const roomBtn = $('#room-button');

const socket = new WebSocket('ws://localhost:3000');

const postMessage = (message, sender) => {
    const newMessage = $('<p>');
    newMessage.text(message);
    newMessage.addClass(sender ? 'sender' : 'receiver');
    chatWindow.append(newMessage);
}

socket.addEventListener('open', function (event) {
    console.log('Connected to the WS Server.');
});

socket.addEventListener('message', function (event) {
    postMessage(event.data, false);
});

chatForm.on('submit', (event) => {
    event.preventDefault();
    const req = {
        type: 'message',
        body: chatInput.val()
    }

    postMessage(chatInput.val(), true);
    socket.send(JSON.stringify(req));
    chatInput.val('');
});

nameBtn.on('click', () => {
    const req = {
        type: 'username',
        body: nameInput.val()
    }
    
    socket.send(JSON.stringify(req));
});

joinBtn.on('click', () => {
    const req = {
        type: 'join',
        body: roomInput
    }

    socket.send(JSON.stringify(req));
})