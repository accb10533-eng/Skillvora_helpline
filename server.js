require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes
const apiRoutes = require('./routes/api');
const aiChatRoutes = require('./routes/ai-chat');
app.use('/api', apiRoutes);
app.use('/api/ai', aiChatRoutes);

app.get('/', (req, res) => {
    res.sendFile('index.html', { root: __dirname });
});

app.listen(port, () => {
    console.log(`Skillvora server running on port ${port}`);
});
