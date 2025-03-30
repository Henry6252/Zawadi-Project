import { getResponseFromGemini, getResponseFromOpenAI } from '../services/aiServices.js';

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
    return `<p>Let's solve this step by step! ✨</p>  
<ol>
  <li>First, let's understand what we're trying to solve.</li>
  <li>If you have <strong>two apples</strong> 🍏🍏 and take away one, how many are left?</li>
</ol>
<p>Tell me your answer, and then I'll help more!</p>`;
  }

  if (/science|why|explain|how does|what happens/.test(lowerQuestion)) {
    return `<p>Great science question! 🌍 Let's think step by step.</p>
<ol>
  <li>What do you already know about this topic? 🤔</li>  
  <li>What do you think happens if we change something? (Like adding heat to ice ❄️➡️💧)</li>
</ol>
<p>Tell me your thoughts, then I'll explain more! 🚀</p>`;
  }

  if (/history|when|who discovered|who invented/.test(lowerQuestion)) {
    return `<p>History is fun! 🏰 Before I tell you the answer:</p>
<ol>
  <li>Do you know when this event happened? Try guessing!</li>  
  <li>What do you think was important about this event? 🤓</li>
</ol>
<p>Tell me your ideas, and I'll explain!</p>`;
  }

  return aiResponse; // Default to AI response if no subject matches
};

export const generateNotes = async (req, res) => {
  const { topic, grade, apiChoice } = req.body;

  if (!topic) {
    return res.status(400).json({ error: "Topic is required" });
  }

  try {
    let response;
    let prompt = `Generate comprehensive, well-structured educational notes on ${topic}`;
    
    if (grade) {
      prompt += ` suitable for ${grade} school students`;
    }
    
    prompt += `. Use headings, bullet points, and highlight important terms with bold. Include 3-5 sections covering key concepts.`;

    // Call AI API based on the apiChoice
    if (apiChoice === 'gemini') {
      response = await getResponseFromGemini(prompt);
    } else {
      response = await getResponseFromOpenAI(prompt);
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

  const aiPrompt = `Generate a quiz on the topic: ${topic}. 
Provide 3 questions with multiple choice answers (2-4 options each).
Make sure to indicate which option is correct.

Format your response as valid JSON matching this structure:
[
  {
    "question": "Question text here?",
    "options": [
      { "text": "Option 1", "correct": true },
      { "text": "Option 2", "correct": false }
    ]
  },
  {
    "question": "Next question here?",
    "options": [
      { "text": "Option 1", "correct": false },
      { "text": "Option 2", "correct": true }
    ]
  }
]`;

  try {
    let response;
    if (apiChoice === 'gemini') {
      response = await getResponseFromGemini(aiPrompt);
    } else {
      response = await getResponseFromOpenAI(aiPrompt);
    }

    // Debug: Log raw response
    console.log("Raw AI Response:", response);

    // Clean response by removing HTML tags for JSON parsing
    let cleanedResponse = response.replace(/<\/?[^>]+(>|$)/g, "").trim();
    // Remove Markdown artifacts
    cleanedResponse = cleanedResponse.replace(/```json|```/g, "").trim();

    // Ensure response is valid JSON
    let formattedResponse;
    try {
      formattedResponse = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error("Error parsing AI response:", parseError);
      
      // Fallback: Try to create JSON ourselves with a single sample question
      return res.status(200).json({ 
        quizQuestions: [
          {
            question: `Sample question about ${topic}?`,
            options: [
              { text: "Sample answer 1", correct: true },
              { text: "Sample answer 2", correct: false }
            ]
          }
        ],
        error: "Could not parse AI response properly" 
      });
    }

    // Ensure response is always an array
    res.status(200).json({ 
      quizQuestions: Array.isArray(formattedResponse) ? formattedResponse : [formattedResponse] 
    });

  } catch (error) {
    console.error("Quiz generation error:", error);
    res.status(500).json({ error: "Error generating quiz" });
  }
};