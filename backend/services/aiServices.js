import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Enhanced function to format AI responses properly with HTML
const formatAIResponse = (text) => {
  return text
    // Headers
    .replace(/#{3,}\s*(.*?)\n/g, "<h3><strong>$1</strong></h3>") // h3
    .replace(/#{2}\s*(.*?)\n/g, "<h2><strong>$1</strong></h2>") // h2
    .replace(/#{1}\s*(.*?)\n/g, "<h1><strong>$1</strong></h1>") // h1
    
    // Text formatting
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") // Bold
    .replace(/\*(.*?)\*/g, "<em>$1</em>") // Italic
    .replace(/__(.*?)__/g, "<u>$1</u>") // Underline
    .replace(/~~(.*?)~~/g, "<del>$1</del>") // Strikethrough
    
    // Lists
    .replace(/^\s*(\d+)\.\s+(.*?)$/gm, "<li>$2</li>") // Numbered list items
    .replace(/^\s*[\-\*]\s+(.*?)$/gm, "<li>$1</li>") // Bullet list items
    
    // Add proper list wrappers
    .replace(/(<li>.*?<\/li>)\s*(<li>)/g, "$1$2") // Join consecutive list items
    .replace(/(?:^|[\r\n])(<li>.*?<\/li>)(?:[\r\n]|$)/g, "<ul>$1</ul>") // Wrap orphaned list items
    
    // Line breaks and paragraphs
    .replace(/\n{2,}/g, "</p><p>") // Convert multiple newlines to paragraph breaks
    .replace(/\n/g, "<br />") // Convert single newlines to line breaks
    
    // Emojis - preserve them
    .replace(/1️⃣/g, "1️⃣")
    .replace(/2️⃣/g, "2️⃣")
    .replace(/3️⃣/g, "3️⃣")
    .replace(/✨/g, "✨")
    .replace(/🍏/g, "🍏")
    .replace(/🌍/g, "🌍")
    .replace(/🤔/g, "🤔")
    .replace(/❄️/g, "❄️")
    .replace(/💧/g, "💧")
    .replace(/🚀/g, "🚀")
    .replace(/🏰/g, "🏰")
    .replace(/🤓/g, "🤓")
    .replace(/📚/g, "📚")
    .replace(/😊/g, "😊");
    
  // Ensure proper HTML wrapper
  let formatted = text;
  if (!formatted.startsWith("<p>")) {
    formatted = "<p>" + formatted;
  }
  if (!formatted.endsWith("</p>")) {
    formatted = formatted + "</p>";
  }
  
  return formatted;
};

// Function to simplify AI responses for educational contexts
const simplifyResponse = (text) => {
  return text
    .replace(/\b(complex|difficult|challenging)\b/g, "easy")
    .replace(/\b(understand|comprehend)\b/g, "get it")
    .concat("\n\n😊 Hope that helps! Let me know if you need more info!");
};

// Function to ensure AI only talks about educational topics
const filterEducationalResponse = (text) => {
  const bannedTopics = ["politics", "news", "adult", "finance"];
  return bannedTopics.some(topic => text.toLowerCase().includes(topic))
    ? "I'm here to help with learning! 📚 Ask me anything about school subjects!"
    : text;
};

export const getResponseFromGemini = async (message) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const result = await model.generateContent(message);
    const responseText = result.response.text();
    
    // Process the response for educational context and proper formatting
    return formatAIResponse(filterEducationalResponse(simplifyResponse(responseText)));
  } catch (error) {
    console.error("Gemini API Error:", error.message || error);
    return "<p>Oops! Something went wrong 🚧. Try again!</p>";
  }
};

export const getResponseFromOpenAI = async (message) => {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/completions",
      {
        model: "text-davinci-003",
        prompt: message,
        max_tokens: 150,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );
    
    const responseText = response.data.choices[0].text.trim();
    return formatAIResponse(responseText);
  } catch (error) {
    console.error("OpenAI API Error:", error.response?.data || error.message);
    return "<p>Error fetching AI response</p>";
  }
};