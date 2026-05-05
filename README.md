# Nova AI - Premium Chatbot Project

This is a high-end, cinematic AI Chatbot interface powered by the **Groq API**. It features a modern, responsive design with glassmorphism, ambient background animations, and real-time conversation memory.

## 🚀 Key Features
- **Ultra-Fast Responses**: Powered by Groq's Llama 3.1 8B model.
- **Premium Design**: Dark mode with ambient orbs, pulsing status indicators, and smooth transitions.
- **Memory Retention**: Remembers previous messages in the conversation.
- **Copy to Clipboard**: Quick-copy bot responses with a single click.
- **Responsive Layout**: Works beautifully on both desktop and mobile.

## 🛠️ Setup & Installation

### 1. Prerequisites
- **Node.js** installed ([nodejs.org](https://nodejs.org/)).
- A **Groq API Key** (Get one for free at [console.groq.com](https://console.groq.com/)).

### 2. Quick Start
1. Open your terminal in this folder.
2. Run the following command to install the server:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔑 Updating your API Key
If you need to change your API key, open `script.js` and update the `GROQ_API_KEY` constant at the top:
```javascript
const GROQ_API_KEY = "your_key_here";
```

## 📂 Project Structure
- `index.html`: The core structure and layout.
- `style.css`: The "Premium" styling and animations.
- `script.js`: The frontend logic, API integration, and memory management.
- `server.js`: A lightweight Node.js server to host the files locally.

---
*Created with focus on performance and visual excellence.*
