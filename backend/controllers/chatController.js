import { getResponseFromGemini, getResponseFromOpenAI } from '../services/aiServices.js';
import axios from 'axios';

export const chatWithAI = async (req, res) => {
  const { message, apiChoice } = req.body;

  try {
    let response;
    if (apiChoice === 'gemini') {
      response = await getResponseFromGemini(message);
    } else {
      response = await getResponseFromOpenAI(message);
    }

    // Process AI response dynamically based on subject
    const processedResponse = generateDynamicResponse(message, response);
    
    res.status(200).json({ response: processedResponse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

// Function to guide the student dynamically before giving the final answer
const generateDynamicResponse = (question, aiResponse) => {
  const lowerQuestion = question.toLowerCase();

  if (/math|add|plus|subtract|multiply|divide|calculate/.test(lowerQuestion)) {
    return `Let's solve this step by step! ✨  
1️⃣ Do you know how to count? Try counting from 1 to 10!  
2️⃣ If you have **two apples** 🍏🍏 and take away one, how many are left?  
Tell me your answer, and then I'll help more!`;
  }

  if (/science|why|explain|how does|what happens/.test(lowerQuestion)) {
    return `Great science question! 🌍 Let's think step by step.  
1️⃣ What do you already know about this topic? 🤔  
2️⃣ What do you think happens if we change something? (Like adding heat to ice ❄️➡️💧)  
Tell me your thoughts, then I'll explain more! 🚀`;
  }

  if (/history|when|who discovered|who invented/.test(lowerQuestion)) {
    return `History is fun! 🏰 Before I tell you the answer,  
1️⃣ Do you know when this event happened? Try guessing!  
2️⃣ What do you think was important about this event? 🤓  
Tell me your ideas, and I'll explain!`;
  }

  return aiResponse; // Default to AI response if no subject matches
};

export const generateNotes = async (req, res) => {
  const { topic, grade, apiChoice } = req.body;

  try {
    let response;
    // Call Gemini API based on the apiChoice
    if (apiChoice === 'gemini') {
      response = await getResponseFromGemini(`Generate notes for the topic: ${topic} for grade: ${grade}`);
    } else {
      response = await getResponseFromOpenAI(`Generate notes for the topic: ${topic} for grade: ${grade}`);
    }

    // Send back the generated notes
    res.status(200).json({ generatedNotes: response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

export const generateQuiz = async (req, res) => {
  const { topic, apiChoice } = req.body;

  if (!topic) {
    return res.status(400).json({ error: "Quiz topic is required" });
  }

  const aiPrompt = `Generate a simple quiz question on the topic: ${topic}. Provide exactly one question with two answer options, where one is correct and the other is incorrect. Format:
{
  "question": "Your question here?",
  "options": [
    { "text": "Option 1", "correct": true },
    { "text": "Option 2", "correct": false }
  ]
}`;

  try {
    let response;
    if (apiChoice === 'gemini') {
      response = await getResponseFromGemini(aiPrompt);
    } else {
      response = await getResponseFromOpenAI(aiPrompt);
    }

    // Debug: Log raw response
    console.log("Raw AI Response:", response);

    // Clean response by removing Markdown artifacts (e.g., ```json)
    // Clean response by removing Markdown artifacts (e.g., ```json)
    let cleanedResponse = response.replace(/```json|```/g, "").trim();

    // Ensure response is valid JSON
    let formattedResponse;
    try {
      formattedResponse = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error("Error parsing AI response:", parseError);
      return res.status(500).json({ error: "Invalid JSON response from AI" });
    }

    // Ensure response is always an array
    res.status(200).json({ quizQuestions: Array.isArray(formattedResponse) ? formattedResponse : [formattedResponse] });


  } catch (error) {
    console.error("Quiz generation error:", error);
    res.status(500).json({ error: "Error generating quiz" });
  }
};
