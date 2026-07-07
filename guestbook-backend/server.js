const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Allow our frontend to communicate with this backend
app.use(cors());
app.use(express.json());

// A temporary array to store messages (in-memory database)
let messages = ["Welcome to my first full-stack app! 🎉"];

// Route 1: Get all messages
app.get('/api/messages', (req, res) => {
    res.json(messages);
});

// Route 2: Receive a new message from the frontend
app.post('/api/messages', (req, res) => {
    const newMessage = req.body.message;
    if (newMessage) {
        messages.push(newMessage);
        res.status(201).json({ success: true, message: "Message saved!" });
    } else {
        res.status(400).json({ success: false, message: "Message cannot be empty." });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});