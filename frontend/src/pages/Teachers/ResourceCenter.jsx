import React, { useState, useEffect, useRef } from "react";
import { FaPaperPlane, FaDownload, FaPrint, FaComments, FaLightbulb } from "react-icons/fa";
import DOMPurify from "dompurify";
import { jsPDF } from "jspdf";

const ResourceCenter = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showTips, setShowTips] = useState(true);
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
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
      setMessages((prev) => [...prev, { text: "Error getting AI response.", sender: "ai" }]);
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
    
    // Add title
    doc.setFontSize(16);
    doc.text("Asiko AI Message", 20, 20);
    
    // Add date
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
    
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
    
    // Save the PDF
    doc.save(`asiko-ai-message-${index}.pdf`);
  };

  const downloadFullChatAsPDF = () => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(18);
    doc.text("Asiko AI Conversation", 20, 20);
    
    // Add date
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 30);
    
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
      
      // Add sender
      const sender = msg.sender === "ai" ? "Asiko AI" : "You";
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
    
    // Save the PDF
    doc.save(`asiko-ai-conversation-${new Date().toISOString().slice(0,10)}.pdf`);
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

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Asiko AI Assistant</h1>
          <p className="text-gray-600 mt-1">Get curriculum guidance, lesson plan ideas, and teaching assistance</p>
        </div>
        
        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Chat Area - Takes 3/4 of space on larger screens */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center">
                  <FaComments className="mr-2 text-blue-600" />
                  Teacher Assistant
                </h2>
                
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setShowTips(!showTips)}
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    aria-label="Toggle tips"
                    title={showTips ? "Hide tips" : "Show tips"}
                  >
                    <FaLightbulb className={showTips ? "text-yellow-500" : ""} />
                  </button>
                  <button 
                    onClick={() => downloadFullChatAsPDF()} 
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    aria-label="Download conversation as PDF"
                    title="Download conversation as PDF"
                  >
                    <FaDownload />
                  </button>
                  <button 
                    onClick={() => printChat()} 
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    aria-label="Print conversation"
                    title="Print conversation"
                  >
                    <FaPrint />
                  </button>
                </div>
              </div>
              
              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto mb-4 h-[50vh] md:h-[60vh] border border-gray-200 rounded-lg p-4">
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="flex justify-center items-center h-full">
                      <div className="text-center text-gray-500">
                        <p className="mb-4 text-lg font-medium">Welcome to Asiko AI Assistant</p>
                        <p className="mb-2">Ask me about:</p>
                        <ul className="text-left inline-block">
                          <li>• Lesson planning and curriculum design</li>
                          <li>• Assessment strategies and tools</li>
                          <li>• Classroom management techniques</li>
                          <li>• Subject-specific teaching resources</li>
                        </ul>
                      </div>
                    </div>
                  )}
                  {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.sender === 'ai' ? 'justify-start' : 'justify-end'}`}>
                      <div 
                        className={`relative p-4 rounded-lg shadow max-w-[85%] md:max-w-[70%] ${
                          msg.sender === 'ai' 
                            ? `bg-blue-50 text-gray-800 rounded-tl-none` 
                            : `bg-blue-600 text-white rounded-tr-none`
                        }`}
                      >
                        {msg.sender === 'ai' ? (
                          <>
                            <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(msg.text) }} />
                            {/* Download button for AI messages */}
                            <button 
                              onClick={() => downloadMessageAsPDF(msg.text, index)}
                              className="absolute -bottom-5 right-0 p-1 rounded-full bg-white text-gray-600 shadow hover:bg-blue-100 hover:text-blue-600"
                              title="Download this message as PDF"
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
                      <div className="p-4 rounded-lg shadow-md bg-blue-50 text-gray-800 rounded-tl-none max-w-[85%] md:max-w-[70%]">
                        <div className="flex space-x-2 items-center">
                          <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                          <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse delay-75"></div>
                          <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse delay-150"></div>
                          <span className="ml-2 text-sm">Processing...</span>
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
                    placeholder="Ask about teaching strategies, lesson plans, educational content..."
                    className="flex-1 resize-none bg-transparent px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button 
                    onClick={sendMessage} 
                    disabled={loading || !input.trim()}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-3 mr-2 rounded-lg transition-colors"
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
          
          {/* Tips Section - Side panel that takes 1/4 of space on larger screens with scrollbar */}
          {showTips && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 sticky top-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Teaching Assistant Tips</h3>
                  <FaLightbulb className="text-yellow-500" />
                </div>
                
                {/* Scrollable tips container */}
                <div className="overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-600 pl-3 py-1">
                      <h4 className="font-medium text-blue-600">Lesson Planning</h4>
                      <p className="text-sm text-gray-700">Ask for grade-specific lesson plans, activity ideas, or curriculum frameworks for any subject.</p>
                    </div>
                    <div className="border-l-4 border-green-600 pl-3 py-1">
                      <h4 className="font-medium text-green-600">Assessment Tools</h4>
                      <p className="text-sm text-gray-700">Request sample quiz questions, rubrics, or evaluation frameworks tailored to your teaching needs.</p>
                    </div>
                    <div className="border-l-4 border-purple-600 pl-3 py-1">
                      <h4 className="font-medium text-purple-600">Concept Explanations</h4>
                      <p className="text-sm text-gray-700">Get simplified explanations of complex topics to help break them down for your students.</p>
                    </div>
                    <div className="border-l-4 border-orange-500 pl-3 py-1">
                      <h4 className="font-medium text-orange-500">Differentiation Strategies</h4>
                      <p className="text-sm text-gray-700">Discover approaches for adapting lessons to meet diverse learning needs and abilities.</p>
                    </div>
                    <div className="border-l-4 border-red-500 pl-3 py-1">
                      <h4 className="font-medium text-red-500">Classroom Management</h4>
                      <p className="text-sm text-gray-700">Learn effective techniques for organizing your classroom and managing student behavior.</p>
                    </div>
                    <div className="border-l-4 border-indigo-600 pl-3 py-1">
                      <h4 className="font-medium text-indigo-600">Technology Integration</h4>
                      <p className="text-sm text-gray-700">Find ways to incorporate digital tools and resources into your teaching practice.</p>
                    </div>
                    <div className="border-l-4 border-pink-500 pl-3 py-1">
                      <h4 className="font-medium text-pink-500">Parent Communication</h4>
                      <p className="text-sm text-gray-700">Get templates and strategies for effective communication with parents and guardians.</p>
                    </div>
                    <div className="border-l-4 border-yellow-500 pl-3 py-1">
                      <h4 className="font-medium text-yellow-500">Project-Based Learning</h4>
                      <p className="text-sm text-gray-700">Explore ideas for engaging, hands-on projects that integrate multiple subject areas.</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-gray-700 italic">
                    "Try asking: 'Can you create a 5th-grade science lesson about the water cycle with hands-on activities?'"
                  </p>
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
`;
document.head.appendChild(styleElement);

export default ResourceCenter;

