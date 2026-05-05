// script.js
// Handles frontend DOM logic, API calls, and Memory Context Retention

const chatBox = document.getElementById('chat-box');
const userInputArea = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-btn');

// GROQ API KEY - Please ensure this is a valid key from https://console.groq.com/
const GROQ_API_KEY = "your_key_here";

// Conversation Memory Tracker - Maintains the array of messages!
let conversationHistory = [
    { role: "system", content: "You are Nova, a premium AI assistant with a sleek, professional, and helpful personality. Your responses should be well-structured, using markdown where appropriate to enhance readability. Keep your tone sophisticated yet accessible." }
];

// Initial Greeting
window.onload = () => {
    appendMessage("Hello! I am Nova. How can I help you today?", "bot", false);
};

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
clearBtn.addEventListener('click', clearMemory);

userInputArea.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

// Clear Chat Memory Function
function clearMemory() {
    // Reset Memory Array back to system prompt only
    conversationHistory = [
        { role: "system", content: "You are Nova, a premium AI assistant with a sleek, professional, and helpful personality. Your responses should be well-structured, using markdown where appropriate to enhance readability. Keep your tone sophisticated yet accessible." }
    ];
    // Clear the visual screen
    chatBox.innerHTML = '';
    // Provide visual confirmation
    appendMessage("Memory reset! Starting a brand new conversation context.", "bot", false);
}

// Send Message Function
async function sendMessage() {
    const text = userInputArea.value.trim();
    if (text === '') return;

    userInputArea.value = '';
    
    // Add User Message to Screen
    appendMessage(text, 'user');
    
    // --> ADD USER MSG TO HISTORY ARRAY <--
    conversationHistory.push({ role: "user", content: text });

    // Disable input and button while thinking
    userInputArea.disabled = true;
    sendBtn.disabled = true;
    sendBtn.style.opacity = '0.5';
    sendBtn.style.cursor = 'not-allowed';

    // Show stylish typing dots
    const loadingId = appendMessage(null, 'bot', true);

    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                // Pass the ENTIRE sequence of arrays here so Groq remembers!
                messages: conversationHistory 
            }) 
        });

        const data = await response.json();
        removeMessage(loadingId);

        if (response.ok && data.choices && data.choices[0]) {
            const botReply = data.choices[0].message.content;
            
            // Add Bot Reply to Screen
            appendMessage(botReply, 'bot');
            
            // --> ADD BOT REPLY TO HISTORY ARRAY <--
            conversationHistory.push({ role: "assistant", content: botReply });
            
        } else {
            console.error("Groq API Error:", data.error);
            let errorMessage = data.error && data.error.message ? data.error.message : JSON.stringify(data.error || data);
            
            if (errorMessage.includes("Invalid API Key")) {
                errorMessage = "Invalid API Key. Please update the GROQ_API_KEY in script.js with a valid key from the Groq Console.";
            }
            
            appendMessage(`System Notice: ${errorMessage}`, 'bot');
        }

    } catch (error) {
        removeMessage(loadingId);
        console.error("Network Error:", error);
        appendMessage(`Network Error: ${error.message}. Is your VPN active?`, 'bot');
    } finally {
        // Re-enable input and button
        userInputArea.disabled = false;
        sendBtn.disabled = false;
        sendBtn.style.opacity = '1';
        sendBtn.style.cursor = 'pointer';
        userInputArea.focus();
    }
}

// Optional helper to structure text formatting nicely
function formatResponse(text) {
    if (!text) return '';
    
    let formatted = text;
    
    // Handle triple backtick code blocks
    formatted = formatted.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    
    // Handle inline code
    formatted = formatted.replace(/`(.*?)`/g, '<code>$1</code>');
    
    // Handle Bold
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // Handle Italic
    formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Handle Bullet Points
    formatted = formatted.replace(/^\s*[-*]\s+(.*)$/gm, '<li>$1</li>');
    formatted = formatted.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    // Handle line breaks for paragraphs
    formatted = formatted.replace(/\n\n/g, '</p><p>');
    formatted = formatted.replace(/\n/g, '<br>');
    
    return `<p>${formatted}</p>`;
}

// Updated DOM appending logic supporting UI layout wrappers
function appendMessage(text, sender, isLoading = false) {
    // Inner Wrapper for Animation and Flow
    const wrapperDiv = document.createElement('div');
    wrapperDiv.classList.add('message-wrapper');
    wrapperDiv.classList.add(sender);

    // Profile Avatar
    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('avatar');
    if (sender === 'bot') {
        avatarDiv.classList.add('bot-icon');
        avatarDiv.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M12 2a2 2 0 0 1 2 2c-.11.66-.5 1.18-1 1.5.04.16.05.33.05.5 0 2.2-1.8 4-4 4-2.2 0-4-1.8-4-4 0-.17.01-.34.05-.5-.5-.32-.89-.84-1-1.5a2 2 0 1 1 2-2c-.11.66-.5 1.18-1 1.5.04.16.05.33.05.5s0 0 0 0v1h10v-1c0-.17.01-.34.05-.5-.5-.32-.89-.84-1-1.5a2 2 0 0 1 2-2zM4.93 18.06A8 8 0 0 0 12 22a8 8 0 0 0 7.07-3.94"></path><path d="M16 14v1a4 4 0 0 1-8 0v-1"></path><path d="M12 10a2 2 0 0 0 2-2"></path><path d="M10 8h4"></path></svg>';
    } else {
        avatarDiv.classList.add('user-icon');
        avatarDiv.innerHTML = 'You';
        avatarDiv.style.fontSize = '0.75rem';
    }

    // Message Bubble Base
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    
    // Assign dots or text
    if (isLoading) {
        messageDiv.innerHTML = '<div class="typing-dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>';
    } else {
        messageDiv.innerHTML = formatResponse(text);
    }

    // Unique ID generation using a combination of timestamp and random string
    const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    wrapperDiv.id = messageId;

    // Build the Bubble
    wrapperDiv.appendChild(avatarDiv);
    wrapperDiv.appendChild(messageDiv);
    
    // Add copy button for bot messages
    if (sender === 'bot' && !isLoading && text) {
        const copyBtn = document.createElement('button');
        copyBtn.className = 'copy-btn';
        copyBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
        copyBtn.title = 'Copy to clipboard';
        copyBtn.onclick = () => {
            navigator.clipboard.writeText(text);
            copyBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" stroke="#10b981" stroke-width="2" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            setTimeout(() => {
                copyBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
            }, 2000);
        };
        wrapperDiv.appendChild(copyBtn);
    }
    
    // Inject
    chatBox.appendChild(wrapperDiv);
    
    // Smooth scroll to bottom
    const viewport = document.querySelector('.chat-viewport');
    viewport.scrollTop = viewport.scrollHeight;

    // Refocus input seamlessly after processing user message
    if (!isLoading) {
        userInputArea.focus();
    }

    return messageId;
}

function removeMessage(messageId) {
    const element = document.getElementById(messageId);
    if (element) {
        element.remove();
    }
}
