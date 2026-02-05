# Chatbot Customization Guide 🤖

## Overview
The Fresh Cake House chatbot is a self-contained, intelligent assistant that can answer customer questions about cakes, orders, delivery, and more.

## Architecture

### Files
- `js/chatbot.js` - Main chatbot logic and AI responses
- `css/chatbot.css` - Chatbot styling and animations

### How It Works
1. User clicks the chat button
2. Chatbot displays welcome screen with quick topics
3. User types a message or clicks a topic
4. Chatbot analyzes the message using keyword matching
5. Returns an appropriate response with quick reply options

## Adding New Responses

### 1. Simple Keyword Response

Add to the `generateResponse()` method in `js/chatbot.js`:

```javascript
// Add after other conditions
if (this.matchKeywords(message, ['keyword1', 'keyword2', 'phrase'])) {
    return {
        text: "Your response text here",
        quickReplies: ['Option 1', 'Option 2', 'Option 3']
    };
}
```

**Example - Adding a "Reviews" response:**
```javascript
if (this.matchKeywords(message, ['reviews', 'rating', 'feedback', 'testimonial'])) {
    return {
        text: "⭐ We're proud of our 4.9/5 rating from 1200+ happy customers! Check out our testimonials section to see what people are saying about our cakes.",
        quickReplies: ['View testimonials', 'Order now', 'Contact us']
    };
}
```

### 2. Complex Conditional Response

For more sophisticated logic:

```javascript
if (this.matchKeywords(message, ['wedding', 'marriage'])) {
    if (message.includes('cake')) {
        return {
            text: "💍 Wedding cakes are our specialty! We create stunning multi-tier cakes...",
            quickReplies: ['View wedding cakes', 'Book consultation', 'Pricing']
        };
    } else {
        return {
            text: "Congratulations on your upcoming wedding! 🎊 Would you like to know about our wedding cakes?",
            quickReplies: ['Yes, show cakes', 'Catering options', 'Dessert table']
        };
    }
}
```

## Updating Knowledge Base

Edit the `cakeData` object in the constructor:

```javascript
this.cakeData = {
    flavors: ['Chocolate', 'Vanilla', 'Red Velvet', 'Strawberry'], // Add/remove flavors
    prices: { min: 300, max: 900 },  // Update price range
    deliveryTime: '2-4 hours',        // Update delivery time
    advanceOrder: '48 hours',         // Update advance order requirement
    deliveryFee: 50,                  // Update delivery fee
    minOrder: 300,                    // Update minimum order
    customization: true,              // Can do custom cakes?
    
    // Add your own properties
    workingHours: '9 AM - 9 PM',
    locations: ['Downtown', 'Uptown', 'Mall Road'],
    paymentMethods: ['Cash', 'Card', 'UPI', 'Wallet']
};
```

Then use it in responses:

```javascript
if (this.matchKeywords(message, ['hours', 'open', 'timing'])) {
    return {
        text: `⏰ We're open ${this.cakeData.workingHours} daily! Visit us anytime or order online 24/7.`,
        quickReplies: ['Order online', 'Visit store', 'Call us']
    };
}
```

## Styling Customization

### Change Colors

In `css/chatbot.css`:

```css
/* Primary gradient (button, header) */
.chatbot-button {
    background: linear-gradient(135deg, #YOUR_COLOR1, #YOUR_COLOR2);
}

/* Message bubbles */
.message.user .message-bubble {
    background: linear-gradient(135deg, #YOUR_COLOR1, #YOUR_COLOR2);
}

/* Quick reply buttons */
.quick-reply-btn {
    border-color: #YOUR_PRIMARY_COLOR;
    color: #YOUR_PRIMARY_COLOR;
}

.quick-reply-btn:hover {
    background: #YOUR_PRIMARY_COLOR;
}
```

### Change Size

```css
/* Make chatbot bigger */
.chatbot-container {
    width: 450px;         /* Default: 380px */
    height: 700px;        /* Default: 600px */
}

/* Make button bigger */
.chatbot-button {
    width: 70px;          /* Default: 60px */
    height: 70px;         /* Default: 60px */
    font-size: 28px;      /* Default: 24px */
}
```

### Change Position

```css
/* Move to left side */
.chatbot-button,
.chatbot-container {
    right: auto;
    left: 24px;
}

/* Move to top */
.chatbot-button {
    bottom: auto;
    top: 24px;
}
```

### Change Avatar/Icon

In `js/chatbot.js`, find the `createChatbotUI()` method:

```javascript
// Change emoji avatar
<div class="chatbot-avatar">
    🎂  <!-- Change this emoji -->
</div>

// Or use Font Awesome icon
<div class="chatbot-avatar">
    <i class="fas fa-robot"></i>  <!-- Use any FA icon -->
</div>

// Or use image
<div class="chatbot-avatar">
    <img src="assets/icons/bot-avatar.png" alt="Bot" />
</div>
```

## Advanced Features

### 1. Add User Name Greeting

```javascript
// In processMessage(), before generating response
if (!this.userName && this.matchKeywords(message, ['my name is', 'i am', "i'm"])) {
    // Extract name from message
    const nameMatch = message.match(/(?:my name is|i am|i'm)\s+(\w+)/i);
    if (nameMatch) {
        this.userName = nameMatch[1];
        return {
            text: `Nice to meet you, ${this.userName}! 😊 How can I help you today?`,
            quickReplies: ['Show cakes', 'Delivery info', 'Order now']
        };
    }
}

// Use name in responses
if (this.userName) {
    return {
        text: `Hi ${this.userName}! Here's what I found...`,
        quickReplies: [...]
    };
}
```

### 2. Add Chat History Persistence

```javascript
// In constructor
this.messages = JSON.parse(localStorage.getItem('chatHistory')) || [];

// In addUserMessage() and addBotMessage()
this.messages.push({ sender: 'user', text: text, time: new Date() });
localStorage.setItem('chatHistory', JSON.stringify(this.messages));

// Add clear history button
clearHistory() {
    localStorage.removeItem('chatHistory');
    this.messages = [];
    document.getElementById('chatbotMessages').innerHTML = '';
    this.showWelcomeScreen();
}
```

### 3. Add Suggested Questions Animation

```javascript
// Rotate through suggested questions
const suggestions = [
    "What flavors do you have?",
    "How much does delivery cost?",
    "Do you make custom cakes?",
    "What are your timings?"
];

let currentSuggestion = 0;
setInterval(() => {
    currentSuggestion = (currentSuggestion + 1) % suggestions.length;
    document.getElementById('chatbotInput').placeholder = 
        suggestions[currentSuggestion];
}, 3000);
```

### 4. Add Sentiment Analysis

```javascript
getSentiment(message) {
    const positiveWords = ['great', 'awesome', 'love', 'excellent', 'perfect'];
    const negativeWords = ['bad', 'terrible', 'hate', 'poor', 'worst'];
    
    const positive = positiveWords.some(word => message.includes(word));
    const negative = negativeWords.some(word => message.includes(word));
    
    if (positive) return 'positive';
    if (negative) return 'negative';
    return 'neutral';
}

// Use in responses
const sentiment = this.getSentiment(message);
if (sentiment === 'negative') {
    return {
        text: "I'm sorry you're having issues. Let me connect you with our support team right away. 😔",
        quickReplies: ['Call support', 'Email us', 'Live agent']
    };
}
```

## Integration with Backend

### Send Chat to Email

```javascript
async sendChatTranscript(email) {
    const transcript = this.messages
        .map(msg => `${msg.sender}: ${msg.text}`)
        .join('\n');
    
    const response = await fetch('/api/send-transcript', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, transcript })
    });
    
    return response.ok;
}
```

### Connect to Real AI API

```javascript
async processMessage(message) {
    this.showTyping();
    
    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_API_KEY'
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: 'You are a helpful cake shop assistant.' },
                    { role: 'user', content: message }
                ]
            })
        });
        
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        this.hideTyping();
        this.addBotMessage(aiResponse);
    } catch (error) {
        this.hideTyping();
        this.addBotMessage("Sorry, I'm having trouble connecting. Please try again.");
    }
}
```

## Testing Tips

1. **Test on different devices** - Mobile, tablet, desktop
2. **Test edge cases** - Long messages, special characters, emojis
3. **Test keyword matching** - Try variations of keywords
4. **Test quick replies** - Ensure they trigger correct responses
5. **Test error handling** - What happens if user sends empty message?

## Performance Optimization

```javascript
// Limit message history to last 50 messages
if (this.messages.length > 50) {
    this.messages = this.messages.slice(-50);
}

// Debounce typing indicator
let typingTimeout;
input.addEventListener('input', () => {
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
        // Send "user is typing" indicator
    }, 300);
});
```

## Debugging

Add console logs to track chatbot behavior:

```javascript
console.log('User message:', message);
console.log('Matched keywords:', matchedKeywords);
console.log('Response:', response);
```

Enable debug mode:

```javascript
constructor() {
    this.debug = true; // Add this
    // ...
}

log(message) {
    if (this.debug) console.log('[Chatbot]', message);
}

// Use throughout code
this.log('Processing message: ' + message);
```

---

Need more help? Check the main README or open an issue!
