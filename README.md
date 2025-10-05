# Real-Time Chat Application

A modern, responsive real-time chat application built with Node.js, Express, and Socket.IO.

## Features

- **Real-time messaging** - Instant message delivery using WebSocket technology
- **User management** - See who's online and when users join/leave
- **Typing indicators** - Know when someone is typing
- **Modern UI** - Beautiful, responsive design with smooth animations
- **Cross-platform** - Works on desktop and mobile devices
- **User-friendly** - Simple login and intuitive interface

## Technologies Used

- **Backend**: Node.js, Express.js, Socket.IO
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with gradients and animations
- **Icons**: Font Awesome

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## How to Use

1. **Enter your username** in the login modal
2. **Click "Join Chat"** to enter the chat room
3. **Start chatting** by typing messages in the input field
4. **See online users** in the sidebar
5. **Watch for typing indicators** when others are composing messages

## Project Structure

```
├── server.js          # Main server file with Socket.IO setup
├── package.json       # Dependencies and scripts
├── public/            # Frontend files
│   ├── index.html     # Main HTML file
│   ├── style.css      # Styling and responsive design
│   └── script.js      # Client-side JavaScript and Socket.IO
└── README.md          # This file
```

## Socket.IO Events

### Client to Server:
- `user-join` - User joins the chat
- `chat-message` - Send a message
- `typing` - Typing indicator

### Server to Client:
- `user-joined` - Notify when user joins
- `user-left` - Notify when user leaves
- `users-list` - Send current users list
- `users-updated` - Update users list
- `message` - Broadcast message to all users
- `user-typing` - Show typing indicator

## Customization

### Styling
- Modify `public/style.css` to change colors, fonts, or layout
- The app uses CSS custom properties for easy theming

### Features
- Add message history persistence
- Implement private messaging
- Add file sharing capabilities
- Include emoji support
- Add message reactions

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Enjoy chatting!** 🚀

