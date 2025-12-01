import React, { useState } from 'react';

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // handle send button
const handleSend = async () => {
  if (input.trim() === "") return;

  // Add user message immediately
  const newMessages = [...messages, { sender: "user", text: input }];
  setMessages(newMessages);

  // Save input and clear box
  const userMessage = input;
  setInput("");

  try {
    // Send to backend
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: userMessage }),
    });
    

    const data = await response.json();

    // Add AI response
    setMessages([...newMessages, { sender: "bot", text: data.reply }]);
  } catch (error) {
    console.error("Error:", error);
    setMessages([...newMessages, { sender: "bot", text: "Error connecting to server." }]);
  }
};


  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>ChatBot</h2>

      {/* Chat messages */}
      <div style={{ 
        border: "1px solid #ccc", 
        padding: "10px", 
        height: "300px", 
        overflowY: "auto",
        marginBottom: "10px"
      }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ margin: "5px 0" }}>
            <b>{msg.sender}:</b> {msg.text}
          </div>
        ))}
      </div>

      {/* Input + Send button */}
      <input 
        type="text" 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        style={{ width: "70%", padding: "5px" }} 
        placeholder="Type your message..."
      />
      <button onClick={handleSend} style={{ padding: "6px 12px", marginLeft: "5px" }}>
        Send
      </button>
    </div>
  );
}

export default App;
