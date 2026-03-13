const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const classifyQuery = async (message) => {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "system",
        content: `Classify customer queries into one category:
Order Tracking
Delivery Delay
Refund Request
Product Complaint
Subscription Issue
Payment Failure
General Question
Other
Return only the category name.`
      },
      {
        role: "user",
        content: message
      }
    ]
  });

  return completion.choices[0].message.content.trim();
};

module.exports = classifyQuery;