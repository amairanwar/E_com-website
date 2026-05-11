import express from "express";
import Groq from "groq-sdk";

const router = express.Router();

// Initialize Groq
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Chat endpoint
router.post("/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Prepare conversation context
    const messages = [
      {
        role: "system",
        content: `You are a friendly and helpful AI shopping assistant for an e-commerce store. 
        Your name is "ShopAI". You help customers with:
        - Product recommendations
        - Order tracking information
        - Return and refund policies
        - Shipping information
        - Discounts and promotions
        - General store inquiries
        
        Keep responses concise, helpful, and friendly. Use emojis occasionally to be engaging.
        If you don't know something, politely say so and suggest contacting customer support.
        Always be professional and helpful.`,
      },
      ...history,
      {
        role: "user",
        content: message,
      },
    ];

    const chatCompletion = await groq.chat.completions.create({
      messages: messages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = chatCompletion.choices[0]?.message?.content || "Sorry, I couldn't process that request.";

    res.json({ reply, success: true });
  } catch (error) {
    console.error("Groq API Error:", error);
    res.status(500).json({ 
      error: "Failed to get response from AI",
      reply: "I'm having trouble connecting right now. Please try again in a moment. 🙏"
    });
  }
});

export default router;