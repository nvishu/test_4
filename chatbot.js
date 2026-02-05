// Fresh Cake House Chatbot
// AI-powered chatbot for cake orders, delivery, and inquiries

class CakeChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.isTyping = false;
        this.userName = null;
        
        // Knowledge base
        this.cakeData = {
            flavors: ['Chocolate Symphony', 'Velvet Elegance', 'French Vanilla Dream', 'Berry Bliss', 'Carrot Supreme', 'Citrus Zest', 'Mocha Delight', 'Rainbow Fantasy', 'Royal Pistachio', 'Mango Mousse', 'Black Forest', 'Tiramisu'],
            prices: { min: 380, max: 620 },
            deliveryTime: '2-4 hours',
            advanceOrder: '48 hours',
            deliveryFee: 50,
            minOrder: 300,
            customization: true
        };
        
        this.init();
    }
    
    init() {
        this.createChatbotUI();
        this.attachEventListeners();
        this.greetUser();
    }
    
    createChatbotUI() {
        const chatbotHTML = `
            <!-- Chatbot Button -->
            <button class="chatbot-button" id="chatbotButton" aria-label="Open chat">
                <i class="fas fa-comments"></i>
                <span class="chatbot-notification" id="chatNotification" style="display: none;">1</span>
            </button>
            
            <!-- Chatbot Container -->
            <div class="chatbot-container" id="chatbotContainer">
                <!-- Header -->
                <div class="chatbot-header">
                    <div class="chatbot-header-info">
                        <div class="chatbot-avatar">
                            🍰
                        </div>
                        <div class="chatbot-status">
                            <div class="chatbot-title">Cake Assistant</div>
                            <div class="chatbot-online">
                                <span class="status-dot"></span>
                                Online
                            </div>
                        </div>
                    </div>
                    <button class="chatbot-close" id="chatbotClose" aria-label="Close chat">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <!-- Messages Area -->
                <div class="chatbot-messages" id="chatbotMessages">
                    <!-- Welcome Screen -->
                    <div class="chatbot-welcome" id="chatbotWelcome">
                        <div class="welcome-icon">🎂</div>
                        <h3>Welcome to Fresh Cake House!</h3>
                        <p>I'm your cake assistant. How can I help you today?</p>
                    </div>
                    
                    <!-- Suggested Topics -->
                    <div class="suggested-topics" id="suggestedTopics">
                        <div class="topic-card" data-topic="menu">
                            <i class="fas fa-birthday-cake"></i>
                            <span>View Menu</span>
                        </div>
                        <div class="topic-card" data-topic="order">
                            <i class="fas fa-shopping-cart"></i>
                            <span>Place Order</span>
                        </div>
                        <div class="topic-card" data-topic="delivery">
                            <i class="fas fa-truck"></i>
                            <span>Delivery Info</span>
                        </div>
                        <div class="topic-card" data-topic="custom">
                            <i class="fas fa-palette"></i>
                            <span>Custom Cakes</span>
                        </div>
                    </div>
                </div>
                
                <!-- Input Area -->
                <div class="chatbot-input-area">
                    <input 
                        type="text" 
                        class="chatbot-input" 
                        id="chatbotInput" 
                        placeholder="Type your message..."
                        autocomplete="off"
                    >
                    <button class="chatbot-send-btn" id="chatbotSend" aria-label="Send message">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }
    
    attachEventListeners() {
        const button = document.getElementById('chatbotButton');
        const closeBtn = document.getElementById('chatbotClose');
        const sendBtn = document.getElementById('chatbotSend');
        const input = document.getElementById('chatbotInput');
        const topicCards = document.querySelectorAll('.topic-card');
        
        button.addEventListener('click', () => this.toggleChat());
        closeBtn.addEventListener('click', () => this.toggleChat());
        sendBtn.addEventListener('click', () => this.handleSend());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSend();
        });
        
        topicCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const topic = e.currentTarget.dataset.topic;
                this.handleTopicClick(topic);
            });
        });
    }
    
    toggleChat() {
        this.isOpen = !this.isOpen;
        const container = document.getElementById('chatbotContainer');
        const button = document.getElementById('chatbotButton');
        const notification = document.getElementById('chatNotification');
        
        if (this.isOpen) {
            container.classList.add('active');
            button.classList.add('active');
            button.innerHTML = '<i class="fas fa-times"></i>';
            notification.style.display = 'none';
            
            // Auto-focus input
            setTimeout(() => {
                document.getElementById('chatbotInput').focus();
            }, 300);
        } else {
            container.classList.remove('active');
            button.classList.remove('active');
            button.innerHTML = '<i class="fas fa-comments"></i><span class="chatbot-notification" id="chatNotification" style="display: none;">1</span>';
        }
    }
    
    handleTopicClick(topic) {
        // Hide welcome screen
        document.getElementById('chatbotWelcome').style.display = 'none';
        document.getElementById('suggestedTopics').style.display = 'none';
        
        const topicMessages = {
            menu: "I'd like to see your cake menu",
            order: "How do I place an order?",
            delivery: "Tell me about delivery options",
            custom: "I want to order a custom cake"
        };
        
        this.addUserMessage(topicMessages[topic]);
        this.processMessage(topicMessages[topic]);
    }
    
    handleSend() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;
        
        // Hide welcome screen if showing
        document.getElementById('chatbotWelcome').style.display = 'none';
        document.getElementById('suggestedTopics').style.display = 'none';
        
        this.addUserMessage(message);
        input.value = '';
        
        this.processMessage(message);
    }
    
    addUserMessage(text) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        const messageHTML = `
            <div class="message user">
                <div class="message-content">
                    <div class="message-bubble">${this.escapeHtml(text)}</div>
                    <div class="message-time">${time}</div>
                </div>
                <div class="message-avatar">
                    <i class="fas fa-user"></i>
                </div>
            </div>
        `;
        
        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        this.scrollToBottom();
    }
    
    addBotMessage(text, quickReplies = []) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        let quickRepliesHTML = '';
        if (quickReplies.length > 0) {
            quickRepliesHTML = '<div class="quick-replies">';
            quickReplies.forEach(reply => {
                quickRepliesHTML += `<button class="quick-reply-btn" data-reply="${reply}">${reply}</button>`;
            });
            quickRepliesHTML += '</div>';
        }
        
        const messageHTML = `
            <div class="message bot">
                <div class="message-avatar">
                    🍰
                </div>
                <div class="message-content">
                    <div class="message-bubble">${text}</div>
                    <div class="message-time">${time}</div>
                    ${quickRepliesHTML}
                </div>
            </div>
        `;
        
        messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
        
        // Attach quick reply listeners
        if (quickReplies.length > 0) {
            const buttons = messagesContainer.querySelectorAll('.quick-reply-btn');
            buttons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const reply = btn.dataset.reply;
                    this.addUserMessage(reply);
                    this.processMessage(reply);
                });
            });
        }
        
        this.scrollToBottom();
    }
    
    showTyping() {
        this.isTyping = true;
        const messagesContainer = document.getElementById('chatbotMessages');
        
        const typingHTML = `
            <div class="message bot typing-message">
                <div class="message-avatar">
                    🍰
                </div>
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        messagesContainer.insertAdjacentHTML('beforeend', typingHTML);
        this.scrollToBottom();
    }
    
    hideTyping() {
        this.isTyping = false;
        const typing = document.querySelector('.typing-message');
        if (typing) typing.remove();
    }
    
    async processMessage(message) {
        this.showTyping();
        
        // Simulate AI thinking time
        await this.delay(1000 + Math.random() * 1000);
        
        this.hideTyping();
        
        const response = this.generateResponse(message.toLowerCase());
        this.addBotMessage(response.text, response.quickReplies);
    }
    
    generateResponse(message) {
        // Greeting
        if (this.matchKeywords(message, ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'])) {
            return {
                text: "Hello! 👋 Welcome to Fresh Cake House! I'm here to help you find the perfect cake. What would you like to know?",
                quickReplies: ['Show menu', 'Delivery info', 'Custom cakes', 'Prices']
            };
        }
        
        // Menu / Products
        if (this.matchKeywords(message, ['menu', 'cakes', 'flavors', 'what do you have', 'show', 'options', 'varieties'])) {
            return {
                text: `🎂 We have ${this.cakeData.flavors.length} delicious cake varieties! Here are some popular ones:\n\n${this.cakeData.flavors.slice(0, 6).map(cake => `🍰 ${cake}`).join('\n')}\n\nPrices range from ₹${this.cakeData.prices.min} to ₹${this.cakeData.prices.max}. Would you like details about any specific cake?`,
                quickReplies: ['Chocolate cakes', 'Prices', 'Order now', 'Custom design']
            };
        }
        
        // Pricing
        if (this.matchKeywords(message, ['price', 'cost', 'how much', 'expensive', 'cheap', 'rate'])) {
            return {
                text: `💰 Our cakes are priced between ₹${this.cakeData.prices.min} and ₹${this.cakeData.prices.max} depending on the flavor and size.\n\n✨ Popular choices:\n🍰 Classic flavors: ₹380-₹450\n🎂 Premium cakes: ₹520-₹620\n\nCustom designs may have additional charges. What size are you looking for?`,
                quickReplies: ['Small (500g)', 'Medium (1kg)', 'Large (2kg)', 'Custom size']
            };
        }
        
        // Delivery
        if (this.matchKeywords(message, ['delivery', 'deliver', 'shipping', 'send', 'courier', 'how long'])) {
            return {
                text: `🚚 Delivery Information:\n\n⏰ Standard delivery: ${this.cakeData.deliveryTime}\n📦 Delivery fee: ₹${this.cakeData.deliveryFee}\n💵 Minimum order: ₹${this.cakeData.minOrder}\n\n🎁 We deliver fresh cakes to your doorstep with care! Same-day delivery available for orders placed before 2 PM.`,
                quickReplies: ['Place order', 'Delivery areas', 'Track order']
            };
        }
        
        // Custom cakes
        if (this.matchKeywords(message, ['custom', 'personalized', 'design', 'theme', 'special', 'unique', 'bespoke'])) {
            return {
                text: `🎨 Yes! We LOVE creating custom cakes!\n\n✨ We can customize:\n🎂 Flavors and fillings\n🎨 Colors and decorations\n📝 Personal messages\n🖼️ Photo cakes\n🎭 Theme-based designs\n\n⏰ Advance order required: ${this.cakeData.advanceOrder}\n\nWould you like to discuss your custom cake design?`,
                quickReplies: ['Birthday cake', 'Wedding cake', 'Anniversary', 'Contact designer']
            };
        }
        
        // Ordering process
        if (this.matchKeywords(message, ['order', 'buy', 'purchase', 'get', 'how to order'])) {
            return {
                text: `📱 Ordering is super easy!\n\n1️⃣ Browse our menu above\n2️⃣ Click "Add to Cart" on your favorite cake\n3️⃣ Review your cart\n4️⃣ Proceed to checkout\n5️⃣ Choose delivery time\n6️⃣ Make payment\n\n🎉 That's it! We'll deliver fresh to your door!\n\nWant me to show you our most popular cakes?`,
                quickReplies: ['Yes, show popular', 'I want custom', 'Call to order']
            };
        }
        
        // Ingredients / Allergens
        if (this.matchKeywords(message, ['ingredients', 'allergen', 'allergy', 'eggless', 'vegan', 'sugar-free', 'gluten'])) {
            return {
                text: `🌿 We care about dietary needs!\n\n✅ Available options:\n🥚 Eggless cakes\n🌱 Vegan options\n🍬 Sugar-free versions\n🌾 Gluten-free (selected flavors)\n\nAll our cakes use premium, fresh ingredients. For specific allergen information, please mention your requirements when ordering, and we'll assist you!`,
                quickReplies: ['Eggless options', 'Vegan cakes', 'Sugar-free', 'Call for details']
            };
        }
        
        // Chocolate specific
        if (this.matchKeywords(message, ['chocolate', 'cocoa', 'choco'])) {
            return {
                text: `🍫 Chocolate lover? You're in for a treat!\n\nOur chocolate cakes:\n🎂 Chocolate Symphony (₹450) - Triple-layer Belgian chocolate\n☕ Mocha Delight (₹460) - Coffee-infused chocolate\n🌰 Choco Hazelnut (₹480) - With praline crunch\n🖤 Black Forest (₹450) - Classic with cherries\n\nAll made with premium Belgian chocolate! Which one tempts you?`,
                quickReplies: ['Chocolate Symphony', 'Mocha Delight', 'See all cakes']
            };
        }
        
        // Birthday
        if (this.matchKeywords(message, ['birthday', 'bday', 'b-day', 'birth day'])) {
            return {
                text: `🎉 Birthday celebration? Perfect!\n\n🎂 Popular birthday cakes:\n🌈 Rainbow Fantasy - Colorful & fun!\n🍰 Chocolate Symphony - Classic favorite\n🎨 Custom photo cakes - Super personal!\n\n🎁 Add-ons available:\n✨ Candles & sparklers\n🎈 Birthday decorations\n💝 Personalized message cards\n\nWhen's the special day?`,
                quickReplies: ['Today!', 'This weekend', 'Next week', 'Custom design']
            };
        }
        
        // Contact
        if (this.matchKeywords(message, ['contact', 'phone', 'call', 'email', 'reach', 'address', 'location'])) {
            return {
                text: `📞 Get in Touch:\n\n📱 Phone: +91 98765 43210\n📧 Email: <a href="/cdn-cgi/l/email-protection" class="__cf_email__" data-cfemail="cca1ada4a2a1a58cadb8a1a9a0e2afa3a1">[email&#160;protected]</a>\n⏰ Hours: 9 AM - 9 PM (Daily)\n\n📍 Visit Us:\nFresh Cake House\n123 Bakery Street, Sweet Avenue\nCity Center, 560001\n\nWe'd love to hear from you!`,
                quickReplies: ['View on map', 'WhatsApp us', 'Place order']
            };
        }
        
        // Thanks
        if (this.matchKeywords(message, ['thanks', 'thank you', 'appreciate', 'great', 'awesome', 'perfect'])) {
            return {
                text: `🥰 You're very welcome! I'm so happy I could help! Is there anything else you'd like to know about our cakes or services?`,
                quickReplies: ['Place order', 'View menu', 'Nothing, bye!']
            };
        }
        
        // Goodbye
        if (this.matchKeywords(message, ['bye', 'goodbye', 'see you', 'later', 'nothing'])) {
            return {
                text: `👋 Thanks for chatting! Have a sweet day! Feel free to reach out anytime you need help with cakes. We're always here! 🎂💕`,
                quickReplies: []
            };
        }
        
        // Default response with AI-like understanding
        return {
            text: `I'd love to help you with that! 🍰\n\nI can assist you with:\n🎂 Our cake menu and flavors\n💰 Pricing information\n🚚 Delivery details\n🎨 Custom cake designs\n📱 How to place an order\n🌿 Dietary options (eggless, vegan, etc.)\n\nWhat would you like to know more about?`,
            quickReplies: ['Show menu', 'Prices', 'Custom cakes', 'Order now']
        };
    }
    
    matchKeywords(message, keywords) {
        return keywords.some(keyword => message.includes(keyword));
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbotMessages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    greetUser() {
        // Show notification after 5 seconds if chat is closed
        setTimeout(() => {
            if (!this.isOpen) {
                const notification = document.getElementById('chatNotification');
                if (notification) {
                    notification.style.display = 'flex';
                }
            }
        }, 5000);
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.cakeChatbot = new CakeChatbot();
});
