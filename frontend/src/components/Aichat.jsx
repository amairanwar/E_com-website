import React, { useState, useRef, useEffect } from "react";
import { FaComments, FaTimes, FaPaperPlane, FaRobot, FaUser } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";

export default function Aichat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! 👋 I'm your AI shopping assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Focus input when chat opens
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [open]);

  // Send message to Groq API
  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      // Get conversation history for context
      const conversationHistory = messages.slice(-5).map(msg => ({
        role: msg.sender === "user" ? "user" : "assistant",
        content: msg.text
      }));

      const response = await axios.post(
        "http://localhost:5000/api/chat",
        {
          message: inputMessage,
          history: conversationHistory,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Add bot response
      const botMessage = {
        id: Date.now() + 1,
        text: response.data.reply,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      toast.error("Failed to get response. Please try again.");
      
      // Add error message
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting. Please try again in a moment.",
        sender: "bot",
        timestamp: new Date(),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Suggested questions
  const suggestedQuestions = [
    "What products do you have?",
    "Track my order",
    "Any discounts?",
    "Return policy",
  ];

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={() => setOpen(true)}
          className="bg-black text-white p-3 rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 flex items-center gap-2 group"
        >
          <FaComments size={22} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-sm">
            Chat with AI
          </span>
        </button>
      </div>

      {/* Chat Modal - Reduced Height */}
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
          <div className="w-[95%] max-w-md h-[480px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-slideUp">
            
            {/* Header - Compact */}
            <div className="bg-gradient-to-r from-black to-gray-800 text-white p-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <FaRobot size={16} />
                </div>
                <div>
                  <h2 className="font-semibold text-sm">AI Shopping Assistant</h2>
                  <p className="text-xs text-gray-300">Powered by Groq AI</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="hover:bg-white/20 p-1.5 rounded-full transition"
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Messages Area - Compact */}
            <div className="flex-1 p-3 overflow-y-auto bg-gradient-to-b from-gray-50 to-gray-100">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`mb-3 flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  } animate-slideIn`}
                >
                  <div
                    className={`max-w-[85%] ${
                      msg.sender === "user"
                        ? "bg-black text-white rounded-l-2xl rounded-br-2xl"
                        : msg.isError
                        ? "bg-red-100 text-red-700 rounded-r-2xl rounded-bl-2xl"
                        : "bg-white text-gray-800 rounded-r-2xl rounded-bl-2xl shadow-sm"
                    } p-2.5`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      {msg.sender === "bot" ? (
                        <FaRobot size={10} className={msg.isError ? "text-red-500" : "text-gray-500"} />
                      ) : (
                        <FaUser size={10} className="text-gray-400" />
                      )}
                      <span className="text-xs opacity-75">
                        {msg.sender === "user" ? "You" : "AI"}
                      </span>
                    </div>
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                    <p className="text-xs opacity-50 mt-1 text-right">
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
              
              {isLoading && (
                <div className="flex justify-start mb-3">
                  <div className="bg-white rounded-r-2xl rounded-bl-2xl shadow-sm p-2.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Suggested Questions - Compact */}
              {messages.length === 1 && !isLoading && (
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-1.5">Suggested:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {suggestedQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setInputMessage(q);
                          setTimeout(() => sendMessage(), 100);
                        }}
                        className="text-xs bg-white border border-gray-300 rounded-full px-2.5 py-1 hover:bg-gray-100 transition"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area - Compact */}
            <div className="p-3 border-t bg-white">
              <div className="flex items-center gap-2">
                <textarea
                  ref={inputRef}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  rows="1"
                  className="flex-1 border rounded-xl px-3 py-2 text-sm outline-none focus:border-black resize-none"
                  style={{ maxHeight: "80px" }}
                />
                <button
                  onClick={sendMessage}
                  disabled={isLoading || !inputMessage.trim()}
                  className="bg-black text-white p-2.5 rounded-xl hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaPaperPlane size={14} />
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-1.5 text-center">
                AI may make mistakes
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(30px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            transform: translateX(-15px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out;
        }
        
        .animate-slideUp {
          animation: slideUp 0.25s ease-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.2s ease-out;
        }
        
        .animate-bounce {
          animation: bounce 0.5s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}