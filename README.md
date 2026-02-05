# Fresh Cake House with AI Chatbot 🍰🤖

A modern, responsive bakery website with an intelligent AI-powered chatbot assistant.

## ✨ New Features

### 🤖 AI Chatbot Assistant
- **Real-time responses** to customer queries
- **Intelligent understanding** of cake orders, delivery, and customization
- **Quick reply buttons** for faster interaction
- **Beautiful animations** and smooth transitions
- **Mobile responsive** chat interface
- **Context-aware responses** based on user questions

### Chatbot Capabilities:
- 🎂 **Menu & Products**: Browse cakes, flavors, and varieties
- 💰 **Pricing**: Get instant price information
- 🚚 **Delivery**: Check delivery times, fees, and areas
- 🎨 **Custom Cakes**: Inquire about custom designs
- 📱 **Order Process**: Learn how to place orders
- 🌿 **Dietary Options**: Ask about eggless, vegan, gluten-free options
- 🎉 **Special Occasions**: Birthday, wedding, anniversary cakes
- 📞 **Contact**: Get contact information and location

## 🎯 All Original Features

✅ Shopping cart with localStorage  
✅ Fully responsive design  
✅ Beautiful animations  
✅ Mobile-friendly navigation  
✅ Cookie consent banner  
✅ Contact form  
✅ Google Maps integration  
✅ Product catalog  
✅ Customer testimonials  

## 📁 Project Structure

```
fresh-cake-house-with-chatbot/
├── index.html                  # Main HTML file
├── css/
│   ├── styles.css             # Original custom styles
│   └── chatbot.css            # Chatbot styles (NEW!)
├── js/
│   ├── config.js              # Tailwind configuration
│   ├── main.js                # Main website logic
│   └── chatbot.js             # Chatbot AI logic (NEW!)
└── assets/
    ├── images/                 # Product images
    └── icons/                  # Favicons and icons
```

## 🚀 Quick Start

### Test Locally
```bash
cd fresh-cake-house-with-chatbot
python -m http.server 8000
```
Visit: `http://localhost:8000`

### Deploy to GitHub Pages
```bash
git init
git add .
git commit -m "Fresh Cake House with AI Chatbot"
git remote add origin https://github.com/YOUR_USERNAME/fresh-cake-house.git
git push -u origin main
```

Then enable GitHub Pages in Settings → Pages

## 🎨 Chatbot Customization

### Modify Responses
Edit `js/chatbot.js` and update the `generateResponse()` function:

```javascript
// Example: Add new keyword response
if (this.matchKeywords(message, ['bestseller', 'popular', 'favorite'])) {
    return {
        text: "Our bestsellers are...",
        quickReplies: ['Order now', 'More info']
    };
}
```

### Change Chatbot Appearance
Edit `css/chatbot.css`:
- Colors: Search for `#e91e63` (primary color)
- Size: Modify `.chatbot-container` width/height
- Position: Change `bottom` and `right` values

### Update Knowledge Base
Edit the `cakeData` object in `js/chatbot.js`:

```javascript
this.cakeData = {
    flavors: ['Your', 'Cake', 'Flavors'],
    prices: { min: 300, max: 800 },
    deliveryTime: '1-2 hours',
    // ... more data
};
```

## 💡 Testing the Chatbot

Try these sample questions:
- "Show me the menu"
- "How much do cakes cost?"
- "Do you deliver?"
- "I want a custom birthday cake"
- "Do you have eggless options?"
- "What are your chocolate cakes?"
- "How do I place an order?"
- "What's your contact number?"

## 🔧 Technologies Used

- HTML5
- CSS3 (with custom animations)
- Vanilla JavaScript (ES6+)
- Tailwind CSS (CDN)
- Font Awesome Icons
- Google Fonts

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🐛 Troubleshooting

### Chatbot not appearing
- Check browser console for errors
- Ensure `chatbot.css` and `chatbot.js` are loaded
- Clear browser cache

### Responses not working
- Verify `chatbot.js` is loaded after DOM
- Check for JavaScript errors in console

### Styling issues
- Ensure CSS files load in correct order
- Check for CSS conflicts with existing styles

## 🔮 Future Enhancements

- [ ] Connect to real AI API (OpenAI, Anthropic Claude)
- [ ] Add voice input/output
- [ ] Multi-language support
- [ ] Chat history persistence
- [ ] Email conversation transcripts
- [ ] Integration with order system
- [ ] Admin dashboard for chat analytics

## 📄 License

MIT License - Feel free to use for your projects!

## 🤝 Contributing

Contributions welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📧 Support

For questions or support:
- GitHub Issues
- Email: <a href="/cdn-cgi/l/email-protection" class="__cf_email__" data-cfemail="4924272f28092839202821672a2624">[email&#160;protected]</a>

---

Made with ❤️ and 🍰 by Fresh Cake House Team
