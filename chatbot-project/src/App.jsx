import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import './App.css'

function App() {
  const [chatMessages, setChatMessages] = useState([
    { message: 'Hello ChatBot', sender: 'user', id: 'id1' },
    { message: 'Hello! How can I help you?', sender: 'robot', id: 'id2' },
    { message: 'Can you get me todays date?', sender: 'user', id: 'id3' },
    { message: 'Today is February 21', sender: 'robot', id: 'id4' }
  ]);

  function clearChat() {
    setChatMessages([]);
  }

  return (
    <div className="chat-container">

      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
        clearChat={clearChat}
      />
    </div>
  );
}

export default App;