import React, { useState, useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { FaTimes, FaTrash, FaSave, FaEllipsisV, FaPaperPlane, FaBook, FaClipboardList } from "react-icons/fa";
import Sidebar from "./Sidebar.jsx";

const ResourceCenter = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const location = useLocation();
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: "student" }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, apiChoice: "gemini" }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { text: data.response, sender: "ai" }]);
    } catch (error) {
      console.error("Chat API Error:", error);
      setMessages((prev) => [...prev, { text: "Error getting AI response.", sender: "ai" }]);
    }

    setLoading(false);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} min-h-screen flex flex-col`}>  
      <div className="p-4 flex justify-between items-center border-b w-full max-w-6xl mx-auto">
        <button onClick={() => setDarkMode(!darkMode)} className="text-2xl">
          {darkMode ? "🌞" : "🌙"}
        </button>
      </div>

      <div className="flex justify-center gap-4 my-2 w-full max-w-6xl mx-auto">
        <button className="flex items-center gap-2 bg-white text-black px-4 py-2 border rounded hover:bg-blue-700 hover:text-white" onClick={() => setShowPopup(true)}>
          <FaBook /> MigoAi
        </button>
        <button className="flex items-center gap-2 bg-white text-black px-4 py-2 border rounded hover:bg-blue-700 hover:text-white" onClick={() => setShowPopup(true)}>
          <FaBook /> Notes
        </button>
        <button className="flex items-center gap-2 bg-white text-black px-4 py-2 border rounded hover:bg-blue-700 hover:text-white" onClick={() => setShowPopup(true)}>
          <FaClipboardList /> Make Quizzes
        </button>
      </div>

      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg relative">
            <button className="absolute top-2 right-2 text-gray-600 hover:text-gray-900" onClick={() => setShowPopup(false)}>
              <FaTimes />
            </button>
            <p className="text-lg font-semibold text-gray-700">This feature is under development</p>
            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setShowPopup(false)}>
              OK
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-1 w-full max-w-6xl mx-auto pl-2">
        <Sidebar />
        <Outlet />
      </div>

      <div className="flex-1 overflow-y-auto max-h-[70vh] p-4 pr-3 mx-auto w-full max-w-5xl bg-gray-100 rounded-lg space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.sender === 'ai' ? 'justify-start' : 'justify-end'} w-full`}>
            <div className={`p-3 rounded-lg break-words max-w-full ${msg.sender === 'ai' ? 'bg-blue-300 text-gray-900' : 'bg-gray-300 text-gray-900'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} className="pb-20" />
      </div>

      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-3xl flex items-center gap-4 bg-white p-4 rounded-lg shadow-md border">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          className="flex-1 border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button onClick={sendMessage} className="bg-blue-700 text-white p-2 rounded-lg hover:bg-blue-800">
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
};

export default ResourceCenter;
