function sendMessage() {
  const input = document.getElementById('chatbot-input');
  const message = input.value.trim();
  const messagesContainer = document.getElementById('chatbot-messages');

  if (message === '') return;

  // Add user message
  const userMessage = document.createElement('div');
  userMessage.classList.add('chatbot-message', 'user-message');
  userMessage.innerText = message;
  messagesContainer.appendChild(userMessage);
  input.value = '';
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  // Add loading indicator
  const loadingMessage = document.createElement('div');
  loadingMessage.classList.add('chatbot-message', 'bot-message', 'loading');
  loadingMessage.innerText = '...';
  messagesContainer.appendChild(loadingMessage);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;

  console.log("Connecting to backend...");

  // ✅ Send user input to backend
  fetch('https://portfolio-chatbot-ozkz.onrender.com/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input: message })
  })
  .then(response => response.json())
  .then(data => {
    messagesContainer.removeChild(loadingMessage);

    // ✅ Bot message (from backend)
    const botMessage = document.createElement('div');
    botMessage.classList.add('chatbot-message', 'bot-message');
    botMessage.innerText = data.message;
    messagesContainer.appendChild(botMessage);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  })
  .catch(error => {
    console.error('Error:', error);

    // Remove loading indicator
    messagesContainer.removeChild(loadingMessage);

    // ✅ Fallback with Saikrishna’s details
    const fallbackResponse = getFallbackResponse(message.toLowerCase());
    const errorMessage = document.createElement('div');
    errorMessage.classList.add('chatbot-message', 'bot-message');
    errorMessage.innerText = fallbackResponse;
    messagesContainer.appendChild(errorMessage);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  });
}