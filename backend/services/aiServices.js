import { GoogleGenerativeAI } from "@google/generative-ai"; 
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Function to format AI responses properly
const formatAIResponse = (text) => {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") // Convert **text** to <strong>text</strong>
    .replace(/##\s*(.*?)\n/g, "<h2><strong>$1</strong></h2>\n") // Convert ## Header to <h2> and make it bold
    .replace(/#\s*(.*?)\n/g, "<h1><strong>$1</strong></h1>\n"); // Convert # Header to <h1> and make it bold
};


export const getResponseFromGemini = async (message) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(message);
    const responseText = result.response.text();

    // Ensure the response stays within educational topics and formats correctly
    return formatAIResponse(filterEducationalResponse(simplifyResponse(responseText)));
  } catch (error) {
    console.error("Gemini API Error:", error.message || error);
    return "Oops! Something went wrong 🚧. Try again!";
  }
};

// Function to simplify AI responses for children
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

    return response.data.choices[0].text.trim();
  } catch (error) {
    console.error("OpenAI API Error:", error.response?.data || error.message);
    return "Error fetching AI response";
  }
};

