import  { useState, useEffect } from 'react';
import axios from 'axios';
import './Message.css';

const Message = ({ user }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const fetchMessages = async () => {
      const response = await axios.get(`http://localhost:5000/api/messages/${user._id}/otherUserId`);
      setMessages(response.data);
    };
    fetchMessages();
  }, [user]);

  const handleSendMessage = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/messages', { 
        sender: user._id, 
        receiver: 'otherUserId', 
        content: newMessage 
      });
      setMessages([...messages, response.data]);
      setNewMessage('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="message-container">
      <h2>Messages</h2>
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender === user._id ? 'sent' : 'received'}`}>
            {msg.content}
          </div>
        ))}
      </div>
      <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Type a message" />
      <button onClick={handleSendMessage}>Send</button>
    </div>
  );
};

export default Message;
