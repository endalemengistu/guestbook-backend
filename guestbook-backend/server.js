const express = require('express');
const cors = require('cors'); // This tells your code to use the CORS package
const app = express();

app.use(cors()); // This tells your server: "Allow outside websites to talk to me!"
app.use(express.json());

let messages = ["Welcome to my first full-stack app! 🎉"];

app.get('/api/messages', (req, res) => {
    res.json(messages);
});

app.post('/api/messages', (req, res) => {
    const newMessage = req.body.message;
    if (newMessage) {
        messages.push(newMessage);
        res.status(201).json({ success: true, message: "Message added!" });
    } else {
        res.status(400).json({ success: false, message: "Message cannot be empty" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
