import React, { useState, useEffect, useRef } from 'react';
import { FaPaperPlane, FaDownload, FaPrint, FaComments, FaLightbulb, FaBook, FaArrowLeft, FaRobot, FaStar, FaGraduationCap, FaMagic, FaQuestion } from 'react-icons/fa';
import DOMPurify from 'dompurify';
import { jsPDF } from 'jspdf';

const LearningMaterials = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTips, setShowTips] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);
  const [theme, setTheme] = useState('default'); // 'default', 'space', 'jungle', 'ocean'

  // Array of fun, encouraging responses for empty messages
  const emptyMessageResponses = [
    "Hmm, I don't see your question yet. Type something to get started!",
    "Your question is a bit too invisible for me to see! Try typing something.",
    "Oops! Looks like you forgot to type your question. I'm ready when you are!",
    "Even the smartest Study Buddy needs a question to answer! What would you like to know?",
    "My crystal ball is a bit foggy with empty messages. Can you ask me something specific?"
  ];

  // Fun themes for children
  const themes = {
    default: {
      primary: 'purple',
      secondary: 'blue',
      accent: 'yellow',
      botMessageBg: 'bg-purple-50',
      userMessageBg: 'bg-purple-600',
      headerText: 'text-purple-700',
      icon: 'text-purple-600'
    },
    space: {
      primary: 'indigo',
      secondary: 'purple',
      accent: 'pink',
      botMessageBg: 'bg-indigo-50',
      userMessageBg: 'bg-indigo-600',
      headerText: 'text-indigo-700',
      icon: 'text-indigo-600'
    },
    jungle: {
      primary: 'green',
      secondary: 'lime',
      accent: 'yellow',
      botMessageBg: 'bg-green-50',
      userMessageBg: 'bg-green-600',
      headerText: 'text-green-700',
      icon: 'text-green-600'
    },
    ocean: {
      primary: 'blue',
      secondary: 'cyan',
      accent: 'teal',
      botMessageBg: 'bg-blue-50',
      userMessageBg: 'bg-blue-600',
      headerText: 'text-blue-700',
      icon: 'text-blue-600'
    }
  };

  const currentTheme = themes[theme];

  // Sample fun avatar images for different themes
  const getThemeAvatar = () => {
    switch(theme) {
      case 'space': return '👨‍🚀';
      case 'jungle': return '🦁';
      case 'ocean': return '🐬';
      default: return '🤖';
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) {
      // Show a random fun message if the input is empty
      const randomResponse = emptyMessageResponses[Math.floor(Math.random() * emptyMessageResponses.length)];
      setMessages([...messages, { text: randomResponse, sender: "ai" }]);
      return;
    }

    let endpoint = "/api/chat";
    let payload = { message: input, apiChoice: "gemini" };

    setMessages([...messages, { text: input, sender: "student" }]);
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

      setMessages((prev) => [...prev, { text: responseText, sender: "ai" }]);
    } catch (error) {
      console.error("API Error:", error);
      setMessages((prev) => [...prev, { 
        text: "Oops! I think my brain needs a quick nap. Let's try again in a moment! 😴", 
        sender: "ai" 
      }]);
    }

    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const downloadMessageAsPDF = (messageText, index) => {
    const doc = new jsPDF();

    // Add title with fun font
    doc.setFontSize(18);
    doc.text("My Amazing Learning Notes", 20, 20);

    // Add date
    doc.setFontSize(12);
    doc.text(`Created on: ${new Date().toLocaleDateString()}`, 20, 30);

    // Add horizontal line
    doc.setLineWidth(0.5);
    doc.line(20, 35, 190, 35);

    // Extract text content if HTML
    let content = messageText;
    if (messageText.includes("<")) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = messageText;
      content = tempDiv.textContent || tempDiv.innerText || messageText;
    }

    // Add message content with word wrap
    doc.setFontSize(12);
    const splitText = doc.splitTextToSize(content, 170);
    doc.text(splitText, 20, 45);

    // Save the PDF with a fun name
    doc.save(`my-cool-notes-${index}.pdf`);
  };

  const downloadFullChatAsPDF = () => {
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(18);
    doc.text("My Learning Adventure", 20, 20);

    // Add date
    doc.setFontSize(10);
    doc.text(`Created on: ${new Date().toLocaleDateString()}`, 20, 30);

    // Add horizontal line
    doc.setLineWidth(0.5);
    doc.line(20, 35, 190, 35);

    let yPosition = 45;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.height;

    messages.forEach((msg, index) => {
      // Extract text content if HTML
      let content = msg.text;
      if (typeof content === 'string' && content.includes("<")) {
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = content;
        content = tempDiv.textContent || tempDiv.innerText || content;
      }

      // Add sender with fun names
      const sender = msg.sender === "ai" ? "Study Buddy" : "Me";
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');

      // Check if we need a new page
      if (yPosition > pageHeight - 20) {
        doc.addPage();
        yPosition = 20;
      }

      doc.text(`${sender}:`, 20, yPosition);
      doc.setFont(undefined, 'normal');

      // Add message content with word wrap
      const splitText = doc.splitTextToSize(content, 170);

      // Check if we need a new page for message content
      if (yPosition + (splitText.length * lineHeight) > pageHeight - 20 && splitText.length > 2) {
        doc.addPage();
        yPosition = 20;
        doc.text(splitText, 20, yPosition);
        yPosition += splitText.length * lineHeight + 10;
      } else {
        yPosition += lineHeight;
        doc.text(splitText, 20, yPosition);
        yPosition += splitText.length * lineHeight + 10;
      }
    });

    // Save the PDF with a fun name
    doc.save(`my-learning-adventure-${new Date().toISOString().slice(0,10)}.pdf`);
  };

  const printChat = () => {
    const printWindow = window.open('', '_blank');

    const chatContent = messages.map((msg, i) => {
      let sender = msg.sender === "ai" ? "Study Buddy" : "Me";
      const themeColor = msg.sender === "ai" ? 
        `color: ${theme === 'default' ? '#7e3af2' : theme === 'space' ? '#4f46e5' : theme === 'jungle' ? '#22c55e' : '#2563eb'};` : 
        'color: #000; text-align: right;';
      
      return `
        <div style="margin-bottom: 1rem; ${themeColor}">
          <strong>${sender}:</strong><br/>
          ${msg.text}
        </div>
      `;
    }).join("");

    printWindow.document.write(`
      <html>
        <head>
          <title>My Learning Adventure</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              margin: 2rem; 
              background-color: #f9f9f9;
            }
            h1 { 
              color: #6366f1; 
              text-align: center;
            }
            .date {
              text-align: center;
              margin-bottom: 1rem;
              color: #666;
            }
            hr {
              border: 1px dashed #d1d5db;
              margin: 1rem 0 2rem 0;
            }
          </style>
        </head>
        <body>
          <h1>My Learning Adventure</h1>
          <p class="date">Date: ${new Date().toLocaleDateString()}</p>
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
  
  // Change theme function
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
  };

  // Clear chat function
  const clearChat = () => {
    if (window.confirm('Are you sure you want to start a new chat? This will clear all your current messages.')) {
      setMessages([]);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className={`flex min-h-screen bg-gray-100 ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className={`text-2xl sm:text-3xl font-bold ${`text-${currentTheme.primary}-800`}`}>Learning Buddy</h1>
          <p className="text-gray-600 mt-1">Your friendly study assistant for homework help and learning</p>
        </div>
        
        {/* Theme Selection Bar */}
        <div className="bg-white rounded-xl shadow-md p-3 mb-6 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center">
            <FaMagic className={`mr-2 text-${currentTheme.primary}-500`} />
            <span className="font-medium">Choose Your Adventure Theme:</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => changeTheme('default')} 
              className={`px-3 py-1.5 rounded-full text-sm font-medium ${theme === 'default' ? 'bg-purple-100 text-purple-700 ring-2 ring-purple-300' : 'bg-gray-100 hover:bg-purple-50'}`}
            >
              Default
            </button>
            <button 
              onClick={() => changeTheme('space')} 
              className={`px-3 py-1.5 rounded-full text-sm font-medium ${theme === 'space' ? 'bg-indigo-100 text-indigo-700 ring-2 ring-indigo-300' : 'bg-gray-100 hover:bg-indigo-50'}`}
            >
              Space
            </button>
            <button 
              onClick={() => changeTheme('jungle')} 
              className={`px-3 py-1.5 rounded-full text-sm font-medium ${theme === 'jungle' ? 'bg-green-100 text-green-700 ring-2 ring-green-300' : 'bg-gray-100 hover:bg-green-50'}`}
            >
              Jungle
            </button>
            <button 
              onClick={() => changeTheme('ocean')} 
              className={`px-3 py-1.5 rounded-full text-sm font-medium ${theme === 'ocean' ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-300' : 'bg-gray-100 hover:bg-blue-50'}`}
            >
              Ocean
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-lg sm:text-xl font-semibold ${`text-${currentTheme.primary}-700`} flex items-center`}>
                  <FaRobot className={`mr-2 ${`text-${currentTheme.primary}-600`}`} />
                  Study Buddy {getThemeAvatar()}
                </h2>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setShowTips(!showTips)}
                    className={`p-2 text-gray-600 hover:text-${currentTheme.primary}-600 hover:bg-${currentTheme.primary}-50 rounded-lg transition-colors`}
                    aria-label="Toggle tips"
                    title={showTips ? "Hide tips" : "Show tips"}
                  >
                    <FaLightbulb className={showTips ? `text-${currentTheme.accent}-500` : ""} />
                  </button>
                  <button 
                    onClick={() => downloadFullChatAsPDF()} 
                    className={`p-2 text-gray-600 hover:text-${currentTheme.primary}-600 hover:bg-${currentTheme.primary}-50 rounded-lg transition-colors`}
                    aria-label="Save as PDF"
                    title="Save as PDF"
                  >
                    <FaDownload />
                  </button>
                  <button 
                    onClick={() => printChat()} 
                    className={`p-2 text-gray-600 hover:text-${currentTheme.primary}-600 hover:bg-${currentTheme.primary}-50 rounded-lg transition-colors`}
                    aria-label="Print"
                    title="Print"
                  >
                    <FaPrint />
                  </button>
                  <button 
                    onClick={() => clearChat()} 
                    className={`p-2 text-gray-600 hover:text-${currentTheme.primary}-600 hover:bg-${currentTheme.primary}-50 rounded-lg transition-colors`}
                    aria-label="New chat"
                    title="Start new chat"
                  >
                    <FaArrowLeft />
                  </button>
                </div>
              </div>
              
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto mb-4 h-[50vh] md:h-[60vh] border border-gray-200 rounded-lg p-4 custom-scrollbar">
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="flex justify-center items-center h-full">
                      <div className="text-center max-w-md">
                        <div className={`text-${currentTheme.primary}-600 text-4xl mb-2`}>
                          {getThemeAvatar()} 
                        </div>
                        <p className={`mb-4 text-lg font-medium text-${currentTheme.primary}-600`}>
                          Hello, I'm your Learning Buddy!
                        </p>
                        <p className="mb-3 text-gray-600">I can help you with:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left mx-auto max-w-sm">
                          <div className={`p-2 rounded-lg bg-${currentTheme.primary}-50 flex items-center`}>
                            <FaQuestion className={`mr-2 text-${currentTheme.primary}-500`} /> 
                            <span>Homework questions</span>
                          </div>
                          <div className={`p-2 rounded-lg bg-${currentTheme.primary}-50 flex items-center`}>
                            <FaBook className={`mr-2 text-${currentTheme.primary}-500`} /> 
                            <span>Making study notes</span>
                          </div>
                          <div className={`p-2 rounded-lg bg-${currentTheme.primary}-50 flex items-center`}>
                            <FaGraduationCap className={`mr-2 text-${currentTheme.primary}-500`} /> 
                            <span>Learning new things</span>
                          </div>
                          <div className={`p-2 rounded-lg bg-${currentTheme.primary}-50 flex items-center`}>
                            <FaStar className={`mr-2 text-${currentTheme.primary}-500`} /> 
                            <span>Fun learning games</span>
                          </div>
                        </div>
                        <p className="mt-4 text-sm text-gray-500">
                          What would you like to learn today?
                        </p>
                      </div>
                    </div>
                  )}
                  {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'ai' ? 'justify-start' : 'justify-end'}`}>
                      <div 
                        className={`relative p-4 rounded-lg shadow max-w-[85%] md:max-w-[70%] ${
                          msg.sender === 'ai' 
                            ? `${currentTheme.botMessageBg} text-gray-800 rounded-tl-none` 
                            : `${currentTheme.userMessageBg} text-white rounded-tr-none`
                        }`}
                      >
                        {msg.sender === 'ai' ? (
                          <>
                            <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(msg.text) }} className="prose max-w-none" />
                            {/* Download button for AI messages */}
                            <button 
                              onClick={() => downloadMessageAsPDF(msg.text, index)}
                              className={`absolute -bottom-5 right-0 p-1.5 rounded-full bg-white text-gray-600 shadow hover:bg-${currentTheme.primary}-100 hover:text-${currentTheme.primary}-600 transition-colors`}
                              title="Save this as a note"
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
                      <div className={`p-4 rounded-lg shadow-md ${currentTheme.botMessageBg} text-gray-800 rounded-tl-none max-w-[85%] md:max-w-[70%]`}>
                        <div className="flex space-x-2 items-center">
                          <div className={`w-2 h-2 rounded-full bg-${currentTheme.primary}-600 animate-pulse`}></div>
                          <div className={`w-2 h-2 rounded-full bg-${currentTheme.primary}-600 animate-pulse delay-75`}></div>
                          <div className={`w-2 h-2 rounded-full bg-${currentTheme.primary}-600 animate-pulse delay-150`}></div>
                          <span className="ml-2 text-sm">Thinking...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>
              
              {/* Input Area */}
              <div className="mt-4">
                <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg">
                  <textarea
                    rows="3"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask me about your homework, subjects you're learning, or help with notes..."
                    className={`flex-1 resize-none bg-transparent px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-${currentTheme.primary}-500`}
                  />
                  <button 
                    onClick={sendMessage} 
                    disabled={loading}
                    className={`bg-${currentTheme.primary}-600 hover:bg-${currentTheme.primary}-700 disabled:opacity-50 text-white p-3 mr-2 rounded-lg transition-colors`}
                    aria-label="Send message"
                  >
                    <FaPaperPlane />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2 ml-1">
                  Press Enter to send, Shift+Enter for a new line
                </p>
              </div>
            </div>
          </div>
          
          {/* Tips Section */}
          {showTips && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 sticky top-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                    <FaLightbulb className={`mr-2 text-${currentTheme.accent}-500`} />
                    Learning Tips
                  </h3>
                </div>
                
                {/* Scrollable tips container */}
                <div className="overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                  <div className="space-y-4">
                    <div className={`border-l-4 border-${currentTheme.primary}-600 pl-3 py-1`}>
                      <h4 className={`font-medium text-${currentTheme.primary}-600`}>Get Homework Help</h4>
                      <p className="text-sm text-gray-700">Need help with your math, science, or other homework? Just ask! I can help solve problems step-by-step.</p>
                    </div>
                    <div className={`border-l-4 border-${currentTheme.secondary}-600 pl-3 py-1`}>
                      <h4 className={`font-medium text-${currentTheme.secondary}-600`}>Make Cool Study Notes</h4>
                      <p className="text-sm text-gray-700">Ask me to create simple notes on any topic you're learning. You can save them as PDFs too!</p>
                    </div>
                    <div className={`border-l-4 border-green-600 pl-3 py-1`}>
                      <h4 className="font-medium text-green-600">Get Simple Explanations</h4>
                      <p className="text-sm text-gray-700">Don't understand something? I can explain it with fun examples that make sense!</p>
                    </div>
                    <div className={`border-l-4 border-red-500 pl-3 py-1`}>
                      <h4 className="font-medium text-red-500">Practice Questions</h4>
                      <p className="text-sm text-gray-700">Want to test what you know? Ask for practice questions on any subject you're studying.</p>
                    </div>
                    <div className={`border-l-4 border-${currentTheme.accent}-500 pl-3 py-1`}>
                      <h4 className={`font-medium text-${currentTheme.accent}-500`}>Try Learning Games</h4>
                      <p className="text-sm text-gray-700">Learning can be fun! Ask for word games, quizzes, and puzzles about what you're studying.</p>
                    </div>
                    <div className={`border-l-4 border-orange-500 pl-3 py-1`}>
                      <h4 className="font-medium text-orange-500">Get Ready For Tests</h4>
                      <p className="text-sm text-gray-700">Have a test coming up? I can help you review the important stuff!</p>
                    </div>
                  </div>
                </div>
                
                {/* Example Prompts Section */}
                <div className="mt-6">
                  <h4 className="font-medium text-gray-700 mb-2">Try asking:</h4>
                  <div className="space-y-2">
                    <div 
                      className={`p-2 bg-${currentTheme.primary}-50 rounded-lg text-sm cursor-pointer hover:bg-${currentTheme.primary}-100 transition-colors`}
                      onClick={() => setInput("Can you explain how photosynthesis works in a simple way?")}
                    >
                      "Can you explain how photosynthesis works in a simple way?"
                    </div>
                    <div 
                      className={`p-2 bg-${currentTheme.primary}-50 rounded-lg text-sm cursor-pointer hover:bg-${currentTheme.primary}-100 transition-colors`}
                      onClick={() => setInput("I need help with this math problem: 3x + 7 = 22. Can you help me solve it?")}
                    >
                      "I need help with this math problem: 3x + 7 = 22. Can you help me solve it?"
                    </div>
                    <div 
                      className={`p-2 bg-${currentTheme.primary}-50 rounded-lg text-sm cursor-pointer hover:bg-${currentTheme.primary}-100 transition-colors`}
                      onClick={() => setInput("Can you make me some flashcards about the water cycle?")}
                    >
                      "Can you make me some flashcards about the water cycle?"
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Add custom scrollbar style
const styleElement = document.createElement('style');
styleElement.innerHTML = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #c5c5c5;
    border-radius: 10px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #a0aec0;
  }
  
  /* Add support for code blocks and other HTML elements */
  .prose {
    max-width: 65ch;
    font-size: 1rem;
    line-height: 1.75;
  }
  
  .prose p {
    margin-top: 1.25em;
    margin-bottom: 1.25em;
  }
  
  .prose strong {
    font-weight: 600;
  }
  
  .prose ul {
    margin-top: 1.25em;
    margin-bottom: 1.25em;
    padding-left: 1.625em;
  }
  
  .prose li {
    margin-top: 0.5em;
    margin-bottom: 0.5em;
    list-style-type: disc;
  }
  
  .prose pre {
    color: #1f2937;
    background-color: #f3f4f6;
    overflow-x: auto;
    font-size: 0.875em;
    line-height: 1.7142857;
    margin-top: 1.7142857em;
    margin-bottom: 1.7142857em;
    border-radius: 0.375rem;
    padding: 0.8571429em 1.1428571em;
  }
  
  .prose code {
    color: #111827;
    font-weight: 600;
    font-size: 0.875em;
  }
  
  .prose pre code {
    background-color: transparent;
    border-width: 0;
    border-radius: 0;
    padding: 0;
    font-weight: 400;
    color: inherit;
    font-size: inherit;
    font-family: inherit;
    line-height: inherit;
  }
  
  .prose table {
    width: 100%;
    table-layout: auto;
    text-align: left;
    margin-top: 2em;
    margin-bottom: 2em;
    font-size: 0.875em;
    line-height: 1.7142857;
  }
  
  .prose thead {
    color: #1f2937;
    font-weight: 600;
    border-bottom-width: 1px;
    border-bottom-color: #d1d5db;
  }
  
  .prose thead th {
    vertical-align: bottom;
    padding-right: 0.5714286em;
    padding-bottom: 0.5714286em;
    padding-left: 0.5714286em;
  }
  
  .prose tbody tr {
    border-bottom-width: 1px;
    border-bottom-color: #e5e7eb;
  }
  
  .prose tbody tr:last-child {
    border-bottom-width: 0;
  }
  
  .prose tbody td {
    vertical-align: top;
    padding-top: 0.5714286em;
    padding-right: 0.5714286em;
    padding-bottom: 0.5714286em;
    padding-left: 0.5714286em
  }
`;
document.head.appendChild(styleElement);

export default LearningMaterials;
