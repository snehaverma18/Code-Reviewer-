require('dotenv').config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey:process.env.GOOGLE_GEMINI_KEY
});


async function main(code) {
  if (!code) {
    console.error("Error: Missing prompt!");
    return;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents:`You are a senior code reviewer with strong expertise in software development. 
     Your task is to review the following code and provide a **concise, structured, and actionable review**.

    Guidelines:
   - ❌ Identify any **bugs, logical errors, or edge cases**.
   - ✅ Suggest improvements to make the code **efficient, clean, and maintainable**.
   - 💡 Provide **alternative approaches** if they improve performance, readability, or clarity. 
   - 📝 Keep the response **short, clear, and structured** (use bullet points or numbered steps).
   - ⚡ Highlight any **performance concerns** or potential optimization opportunities.
   - 🔹 Only provide relevant and useful suggestions; avoid unnecessary explanation.
   - ✏️ If applicable, include **small refactored code snippets** for clarity.

    Here is the code to review: ${code}` ,
    });

 
    const result = response.candidates[0].content.parts[0].text;

   
    return result;
  } catch (error) {
    console.error("Error generating content:", error);
  }
}




module.exports=main;