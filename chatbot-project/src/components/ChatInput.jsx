import { useState } from 'react'
import { Chatbot } from 'supersimpledev'

export function ChatInput({ chatMessages, setChatMessages, clearChat }) {
  const [inputText, setInputText] = useState('');

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function sendMessage() {
    if (!inputText.trim()) return;

    const newChatmessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];
    setChatMessages(newChatmessages);

    const response = Chatbot.getResponse(inputText);
    setChatMessages([
      ...newChatmessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setInputText('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      sendMessage();
    }
  }

  return (
    <div className="input-area">
      <input
        placeholder="Send a message to ChatBot"
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value={inputText}
      />

      <button onClick={sendMessage} className="send-button">
        Send
      </button>

      <button onClick={clearChat} className="clear-button">
        Clear
      </button>
    </div>
  );
}