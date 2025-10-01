const functions = require("firebase-functions");
const {GoogleGenerativeAI} = require("@google/generative-ai");

const API_KEY = functions.config().gemini.key;

const genAI = new GoogleGenerativeAI(API_KEY);

exports.askGemini = functions.https.onCall(async (data, context) => {
  const prompt = data.prompt;

  if (!prompt) {
    // THIS IS THE FIX: We break the long string into two parts.
    const errorMessage = "The function must be called with one argument " +
                         "'prompt' containing the text to send.";
    throw new functions.https.HttpsError("invalid-argument", errorMessage);
  }

  try {
    const model = genAI.getGenerativeModel({model: "gemini-pro"});
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return {response: text};
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new functions.https.HttpsError(
        "internal",
        "An error occurred while calling the Gemini API.",
    );
  }
});
