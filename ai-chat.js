const express = require('express');
const router = express.Router();

// Get AI response
router.post('/chat', async (req, res) => {
    try {
        const { message } = req.body;
        const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
        
        // Call OpenRouter API
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'https://skillvora.com',
                'X-Title': 'Skillvora AI Assistant'
            },
            body: JSON.stringify({
                model: 'openai/gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a helpful AI assistant for Skillvora, a freelance marketplace. Be concise and helpful.'
                    },
                    {
                        role: 'user',
                        content: message
                    }
                ]
            })
        });
        
        const data = await response.json();
        
        if (data.choices && data.choices[0]) {
            res.json({ response: data.choices[0].message.content });
        } else {
            // Fallback to local responses
            const localResponses = {
                'hello': 'Hello! How can I help you today?',
                'hi': 'Hi there! What can I do for you?',
                'services': 'We offer various freelance services including logo design, web development, content writing, and more. Check out our services page!',
                'jobs': 'You can browse available jobs on our jobs page. Create an account to apply for jobs.',
                'freelancers': 'Browse our talented freelancers on the freelancers page. You can filter by skill and rating.',
                'pricing': 'Our pricing starts from $10 for basic services. Check the pricing page for more details.',
                'help': 'I can help you with navigating the site, finding services, or answering questions about Skillvora.',
                'contact': 'You can contact us via WhatsApp at 03202610394 or email at jnest939@gmail.com.',
                'default': 'Thanks for your message! I\'m a demo AI assistant. For more help, please contact our support team.'
            };
            
            const lowerMessage = message.toLowerCase();
            let localResponse = localResponses.default;
            
            for (const key in localResponses) {
                if (lowerMessage.includes(key)) {
                    localResponse = localResponses[key];
                    break;
                }
            }
            
            res.json({ response: localResponse });
        }
    } catch (error) {
        // Fallback to local responses on error
        const localResponses = {
            'hello': 'Hello! How can I help you today?',
            'hi': 'Hi there! What can I do for you?',
            'services': 'We offer various freelance services including logo design, web development, content writing, and more. Check out our services page!',
            'jobs': 'You can browse available jobs on our jobs page. Create an account to apply for jobs.',
            'freelancers': 'Browse our talented freelancers on the freelancers page. You can filter by skill and rating.',
            'pricing': 'Our pricing starts from $10 for basic services. Check the pricing page for more details.',
            'help': 'I can help you with navigating the site, finding services, or answering questions about Skillvora.',
            'contact': 'You can contact us via WhatsApp at 03202610394 or email at jnest939@gmail.com.',
            'default': 'Thanks for your message! I\'m a demo AI assistant. For more help, please contact our support team.'
        };
        
        const lowerMessage = req.body.message.toLowerCase();
        let localResponse = localResponses.default;
        
        for (const key in localResponses) {
            if (lowerMessage.includes(key)) {
                localResponse = localResponses[key];
                break;
            }
        }
        
        res.json({ response: localResponse });
    }
});

module.exports = router;