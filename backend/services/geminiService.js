console.log(
    "Gemini key:",
    process.env.GEMINI_API_KEY?.substring(0, 10)
);
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();


const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);


async function extractRecipe(caption) {

    const model = genAI.getGenerativeModel({
        model: "gemini-3.5-flash"
    });


    const prompt = `
You are a recipe extraction assistant.

Extract ONLY the ingredients and instructions explicitly mentioned
in the Instagram caption.

Rules:
- Do not add missing ingredients.
- Do not estimate quantities.
- Do not create cooking steps that are not provided.
- Ignore usernames, timestamps, advertisements, links, and hashtags.

Return ONLY valid JSON.

Format:

{
  "title": "",
  "ingredients": [],
  "instructions": []
}


Instagram Caption:

${caption}
`;


    const result = await model.generateContent(prompt);


    const response = result.response.text();


    // Remove markdown formatting if Gemini returns ```json
    const cleanedResponse = response
        .replace("```json", "")
        .replace("```", "")
        .trim();


    return JSON.parse(cleanedResponse);
}


module.exports = extractRecipe;