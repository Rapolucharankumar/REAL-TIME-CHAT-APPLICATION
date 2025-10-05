// Socket.IO Client
const socket = io();

// DOM Elements
const loginModal = document.getElementById('loginModal');
const chatInterface = document.getElementById('chatInterface');
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const messagesContainer = document.getElementById('messagesContainer');
const usersList = document.getElementById('usersList');
const userCount = document.getElementById('userCount');
const typingIndicator = document.getElementById('typingIndicator');
const typingText = document.getElementById('typingText');

// State
let currentUser = null;
let typingTimer = null;
let isTyping = false;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Focus on username input
    usernameInput.focus();
    
    // Handle login form submission
    loginForm.addEventListener('submit', handleLogin);
    
    // Handle message input
    messageInput.addEventListener('keypress', handleMessageKeypress);
    messageInput.addEventListener('input', handleTyping);
    
    // Handle send button click
    sendButton.addEventListener('click', sendMessage);
});

// Socket event listeners
socket.on('connect', () => {
    console.log('Connected to server');
});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
    showSystemMessage('Connection lost. Attempting to reconnect...');
});

socket.on('user-joined', (data) => {
    showSystemMessage(data.message);
    addUserToList(data);
});

socket.on('user-left', (data) => {
    showSystemMessage(data.message);
    removeUserFromList(data.id);
});

socket.on('users-list', (users) => {
    updateUsersList(users);
});

socket.on('users-updated', (users) => {
    updateUsersList(users);
    updateUserCount(users.length);
});

socket.on('message', (data) => {
    addMessage(data);
});

socket.on('user-typing', (data) => {
    showTypingIndicator(data);
});

// Event handlers
function handleLogin(e) {
    e.preventDefault();
    const username = usernameInput.value.trim();
    
    if (username) {
        currentUser = username;
        socket.emit('user-join', username);
        showChatInterface();
    }
}

function handleMessageKeypress(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
}

function handleTyping() {
    if (!isTyping) {
        isTyping = true;
        socket.emit('typing', { isTyping: true });
    }
    
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
        if (isTyping) {
            isTyping = false;
            socket.emit('typing', { isTyping: false });
        }
    }, 1000);
}

function sendMessage() {
    const message = messageInput.value.trim();
    
    if (message && currentUser) {
        socket.emit('chat-message', { message });
        messageInput.value = '';
        messageInput.focus();
        
        // Stop typing indicator
        if (isTyping) {
            isTyping = false;
            socket.emit('typing', { isTyping: false });
        }
    }
}

// UI Functions
function showChatInterface() {
    loginModal.style.display = 'none';
    chatInterface.style.display = 'flex';
    messageInput.disabled = false;
    sendButton.disabled = false;
    messageInput.focus();
}

function addMessage(data) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${data.id === socket.id ? 'own' : 'other'}`;
    
    const time = new Date(data.timestamp).toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <div class="message-header">
                <span class="message-username">${data.username}</span>
                <span class="message-time">${time}</span>
            </div>
            <div class="message-text">${escapeHtml(data.message)}</div>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
}

function addUserToList(user) {
    const userItem = document.createElement('div');
    userItem.className = 'user-item';
    userItem.id = `user-${user.id}`;
    
    const initial = user.username.charAt(0).toUpperCase();
    
    userItem.innerHTML = `
        <div class="user-avatar">${initial}</div>
        <span class="user-name">${escapeHtml(user.username)}</span>
    `;
    
    usersList.appendChild(userItem);
}

function removeUserFromList(userId) {
    const userItem = document.getElementById(`user-${userId}`);
    if (userItem) {
        userItem.remove();
    }
}

function updateUsersList(users) {
    usersList.innerHTML = '';
    users.forEach(user => {
        addUserToList(user);
    });
}

function updateUserCount(count) {
    userCount.textContent = count;
}

function showSystemMessage(message) {
    const systemDiv = document.createElement('div');
    systemDiv.className = 'system-message';
    systemDiv.textContent = message;
    
    messagesContainer.appendChild(systemDiv);
    scrollToBottom();
}

function showTypingIndicator(data) {
    if (data.isTyping) {
        typingText.textContent = `${data.username} is typing...`;
        typingIndicator.style.display = 'block';
    } else {
        typingIndicator.style.display = 'none';
    }
}

function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, stop typing indicator
        if (isTyping) {
            isTyping = false;
            socket.emit('typing', { isTyping: false });
        }
    }
});

// Handle beforeunload
window.addEventListener('beforeunload', () => {
    if (isTyping) {
        socket.emit('typing', { isTyping: false });
    }
});

