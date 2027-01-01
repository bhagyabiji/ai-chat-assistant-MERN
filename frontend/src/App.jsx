
import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! How can I help you today?"
    }
  ]);

  const [previousId, setPreviousId] = useState(null);
  function clearChat() {
    setMessages([
      {
        role: "assistant",
        text: "Hello! How can I help you today?"
      }
    ]);

    setPreviousId(null);
    setError("");
    setMessage("");
  }


  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading, error]);

  async function handleSend() {
    if (!message.trim() || loading) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage }
    ]);

    setMessage("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage,
          previousId: previousId
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply }
      ]);

      setPreviousId(data.id);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <div className="header">
        <h1>AI Chat Assistant</h1>
        <button onClick={clearChat}>Clear Chat</button>
      </div>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.role}`}
          >
            <strong>
              {msg.role === "user" ? "You" : "AI"}:
            </strong>{" "}
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="message assistant">
            AI is thinking...
          </div>
        )}

        {error && (
          <div className="error">
            Error: {error}
          </div>
        )}
        <div ref={chatEndRef}></div>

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
          disabled={loading}
        />

        <button
          onClick={handleSend}
          disabled={loading || !message.trim()}
        >
          {loading ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default App;
