
import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! How can I help you today?"
    }
  ]);

  function handleSend() {
    if (message.trim() === "") return;

    const newMessage = {
      role: "user",
      text: message
    };

    setMessages([...messages, newMessage]);
    setMessage("");
  }

  return (
    <div className="app">
      <h1>AI Chat Assistant</h1>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.role}`}
          >
            <strong>{msg.role === "user" ? "You" : "AI"}:</strong>
            {" "}{msg.text}
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />

        <button onClick={handleSend}>
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
