import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';

function ChatMessages({ chatMessages }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  return (
    <div className="messages">
      {chatMessages.map(chatMessage => (
        <ChatMessage
          key={chatMessage.id}
          message={chatMessage.message}
          sender={chatMessage.sender}
        />
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
}

export default ChatMessages;