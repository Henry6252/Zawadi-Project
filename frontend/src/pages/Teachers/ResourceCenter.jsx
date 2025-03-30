import React, { useState, useEffect, useRef } from "react";
import { Outlet } from "react-router-dom";
import { 
  FaPaperPlane, 
  FaMoon, 
  FaSun, 
  FaDownload, 
  FaPrint,
  FaComments,
  FaClipboardList,
  FaBook,
  FaInfoCircle
} from "react-icons/fa";
import Sidebar from "./Sidebar.jsx";
import DOMPurify from "dompurify";

const ResourceCenter = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [mode, setMode] = useState("chat"); // chat, quiz, notes
  const [topic, setTopic] = useState("");
  const [grade, setGrade] = useState("");
  const [privacyNotice, setPrivacyNotice] = useState(true);
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    let endpoint = "/api/chat";
    let payload = { message: input, apiChoice: "gemini" };
    
    if (mode === "quiz") {
      endpoint = "/api/chat/quiz";
      payload = { topic: input, apiChoice: "gemini" };
    } else if (mode === "notes") {
      endpoint = "/api/chat/notes";
      payload = { 
        topic: topic || input, 
        grade: grade || "General", 
        apiChoice: "gemini" 
      };
    }
    
    setMessages([...messages, { text: input, sender: "student", mode }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      let responseText = data.response;
      
      if (mode === "quiz") {
        responseText = data.quizQuestions ? formatQuizQuestions(data.quizQuestions) : "No quiz questions generated.";
      } else if (mode === "notes") {
        responseText = data.generatedNotes || "No notes generated.";
      }
      
      setMessages((prev) => [...prev, { text: responseText, sender: "ai", mode }]);
    } catch (error) {
      console.error("API Error:", error);
      setMessages((prev) => [...prev, { text: "Error getting AI response.", sender: "ai", mode }]);
    }

    setLoading(false);
  };

  const formatQuizQuestions = (questions) => {
    if (!questions || !questions.length) return "<p>No questions available</p>";
    
    return questions.map((q, i) => `
      <div class="quiz-question">
        <h3>Question ${i+1}: ${q.question}</h3>
        <ul>
          ${q.options.map((opt, j) => `
            <li>
              <label>
                <input type="radio" name="q${i}" value="${j}" ${opt.correct ? 'data-correct="true"' : ''} /> 
                ${opt.text}
              </label>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const downloadMessage = (messageText, index) => {
    const element = document.createElement("a");
    let content = messageText;
    
    // If the message contains HTML, extract just the text content
    if (messageText.includes("<")) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = messageText;
      content = tempDiv.textContent || tempDiv.innerText || messageText;
    }
    
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `asiko-ai-message-${index}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadFullChat = () => {
    const chatContent = messages.map((msg, i) => {
      let sender = msg.sender === "ai" ? "Asiko AI" : "You";
      let content = msg.text;
      
      // If the message contains HTML, extract just the text content
      if (typeof content === 'string' && content.includes("<")) {
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = content;
        content = tempDiv.textContent || tempDiv.innerText || content;
      }
      
      return `${sender} (${new Date().toLocaleDateString()}): ${content}\n`;
    }).join("\n\n");
    
    const element = document.createElement("a");
    const file = new Blob([chatContent], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `asiko-ai-conversation-${new Date().toISOString().slice(0,10)}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const printChat = () => {
    const printWindow = window.open('', '_blank');
    
    const chatContent = messages.map((msg, i) => {
      let sender = msg.sender === "ai" ? "Asiko AI" : "You";
      return `
        <div style="margin-bottom: 1rem; ${msg.sender === 'ai' ? 'color: #1a56db;' : 'color: #000; text-align: right;'}">
          <strong>${sender}:</strong><br/>
          ${msg.text}
        </div>
      `;
    }).join("");
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Asiko AI Conversation</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 2rem; }
          </style>
        </head>
        <body>
          <h1>Asiko AI Conversation</h1>
          <p>Date: ${new Date().toLocaleDateString()}</p>
          <hr />
          ${chatContent}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (newMode !== "notes") {
      setTopic("");
      setGrade("");
    }
  };

  return (
    <div className={`${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} min-h-screen flex flex-col transition-colors duration-300`}>  
      <header className="p-4 flex justify-between items-center border-b shadow-sm bg-white dark:bg-gray-800 dark:border-gray-700 w-full">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">Asiko AI</h1>
          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">Teacher Assistant</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => downloadFullChat()} 
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            aria-label="Download conversation"
            title="Download conversation"
          >
            <FaDownload />
          </button>
          <button 
            onClick={() => printChat()} 
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
            aria-label="Print conversation"
            title="Print conversation"
          >
            <FaPrint />
          </button>
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-yellow-300' : 'bg-gray-200 text-gray-700'}`}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </header>

      <div className="w-full border-b px-4 py-2 bg-white dark:bg-gray-800 shadow-sm">
        <div className="flex justify-center space-x-1 md:space-x-4 max-w-3xl mx-auto">
          <button 
            onClick={() => handleModeChange("chat")} 
            className={`px-3 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              mode === "chat" 
                ? "bg-blue-600 text-white" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            <FaComments className="hidden md:block" /> <span className="text-sm md:text-base">Chat</span>
          </button>
          <button 
            onClick={() => handleModeChange("quiz")} 
            className={`px-3 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              mode === "quiz" 
                ? "bg-blue-600 text-white" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            <FaClipboardList className="hidden md:block" /> <span className="text-sm md:text-base">Quiz</span>
          </button>
          <button 
            onClick={() => handleModeChange("notes")} 
            className={`px-3 py-2 rounded-lg flex items-center gap-2 transition-colors ${
              mode === "notes" 
                ? "bg-blue-600 text-white" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            <FaBook className="hidden md:block" /> <span className="text-sm md:text-base">Notes</span>
          </button>
        </div>
      </div>

      {privacyNotice && (
        <div className={`w-full px-4 py-3 ${darkMode ? 'bg-blue-900 text-blue-100' : 'bg-blue-50 text-blue-800'}`}>
          <div className="max-w-3xl mx-auto flex items-start md:items-center justify-between">
            <div className="flex items-start md:items-center gap-2">
              <FaInfoCircle className="mt-1 md:mt-0" />
              <p className="text-sm">We don't store your conversations. You can download or print your chat at any time.</p>
            </div>
            <button 
              onClick={() => setPrivacyNotice(false)} 
              className="text-sm underline hover:no-underline ml-4"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-1 w-full max-w-7xl mx-auto">
        <div className="hidden md:block w-64 p-4">
          <Sidebar />
        </div>
        
        <main className="flex-1 flex flex-col p-4">
          {mode === "notes" && (
            <div className={`p-4 mb-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md`}>
              <h2 className="text-lg font-semibold mb-3">Generate Notes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Topic</label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Photosynthesis"
                    className={`w-full px-3 py-2 border rounded-md ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Grade Level</label>
                  <select 
                    value={grade} 
                    onChange={(e) => setGrade(e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  >
                    <option value="">Select Grade</option>
                    <option value="Elementary">Elementary School</option>
                    <option value="Middle">Middle School</option>
                    <option value="High">High School</option>
                    <option value="College">College</option>
                  </select>
                </div>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Or type your specific request in the chat box below
              </div>
            </div>
          )}

          {mode === "quiz" && (
            <div className={`p-4 mb-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md`}>
              <h2 className="text-lg font-semibold mb-3">Generate Quiz Questions</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                Type the subject or topic you want to create a quiz for in the chat box below.
              </p>
              <div className="text-sm">
                <strong>Example:</strong> "Create a science quiz about the solar system for 5th grade"
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto mb-4 rounded-lg">
            {messages.length === 0 && (
              <div className={`p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md mb-4`}>
                <h2 className={`text-xl font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-2`}>Welcome to Asiko AI</h2>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Your professional teaching assistant. Ask questions about lesson plans, 
                  educational content, or how to explain complex concepts to students.
                </p>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} mt-3`}>
                  Use the tabs above to switch between Chat, Quiz, and Notes modes.
                </p>
              </div>
            )}
            
            <div className="space-y-4 pb-20">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.sender === 'ai' ? 'justify-start' : 'justify-end'}`}>
                  <div 
                    className={`relative p-4 rounded-lg shadow max-w-[85%] md:max-w-[70%] ${
                      msg.sender === 'ai' 
                        ? `${darkMode ? 'bg-gray-700 text-white' : 'bg-blue-50 text-gray-800'} rounded-tl-none` 
                        : `${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white'} rounded-tr-none`
                    }`}
                  >
                    {msg.sender === 'ai' ? (
                      <>
                        <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(msg.text) }} />
                        {/* Download button for AI messages */}
                        <button 
                          onClick={() => downloadMessage(msg.text, index)}
                          className={`absolute -bottom-5 right-0 p-1 rounded-full ${
                            darkMode ? 'bg-gray-600 text-white' : 'bg-white text-gray-600'
                          } shadow hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-gray-700`}
                          title="Download this message"
                        >
                          <FaDownload size={12} />
                        </button>
                      </>
                    ) : (
                      <p>{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className={`p-4 rounded-lg shadow-md ${darkMode ? 'bg-gray-700 text-white' : 'bg-blue-50 text-gray-800'} rounded-tl-none max-w-[85%] md:max-w-[70%]`}>
                    <div className="flex space-x-2 items-center">
                      <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                      <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse delay-75"></div>
                      <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse delay-150"></div>
                      <span className="ml-2 text-sm">Thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>
          
          <div className={`fixed bottom-4 left-0 right-0 mx-auto w-full max-w-3xl px-4 md:px-0`}>
            <div className={`flex items-center gap-2 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} p-3 rounded-lg shadow-lg border`}>
              <textarea
                rows="1"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  mode === "chat" ? "Ask Asiko AI a question..." : 
                  mode === "quiz" ? "What topic would you like a quiz on?" :
                  "Describe the notes you need..."
                }
                className={`flex-1 resize-none ${
                  darkMode 
                    ? 'bg-gray-700 text-white placeholder-gray-400 border-gray-600' 
                    : 'bg-gray-50 text-gray-900 border-gray-300'
                } px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 border`}
              />
              <button 
                onClick={sendMessage} 
                disabled={loading || !input.trim() && !topic.trim()}
                className={`${
                  darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700'
                } disabled:opacity-50 text-white p-3 rounded-lg transition-colors`}
                aria-label="Send message"
              >
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </main>
        
        <div className="hidden lg:block w-64 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ResourceCenter;