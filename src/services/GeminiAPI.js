import axios from 'axios';

const API_KEY = 'AIzaSyAPxcOMTwbFxTGygJ3PDUFfUygu1CB-0Vw'; // 🔑 Replace with your real key

const geminiAPI = axios.create({
  baseURL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
  params: {
    key: API_KEY,
  },
  headers: {
    'Content-Type': 'application/json',
  },
});

export const sendMessageToGemini = async (userMessage, contextText) => {
  const prompt = `
  You are a helpful assistant. Use only the context below to answer based on the topic, keyword, or question provided. 
  Even if the input is a single word, try to match it to any relevant information in the context.
  If the answer is not in the context, reply with: "Sorry, I did not understand the question."

  Context:
  ${contextText}

  Question:
  ${userMessage}
  `;
  try {
    const response = await geminiAPI.post('', {
      contents: [
        { parts: [{ text: prompt }] },
      ],
    });

    const result = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!result || result.toLowerCase().includes("i don't know")) {
      return 'Sorry, I did not understand the question.';
    }

    return result;
  } catch (error) {
    console.error('Gemini API error:', error);
    return 'Sorry, something went wrong.';
  }
};  
