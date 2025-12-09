import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Message } from "../types";

// Safety check for API key
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateResponse = async (
  history: Message[],
  leadName: string,
  company: string
): Promise<string> => {
  if (!apiKey) return "Error: API Key is missing.";

  const model = "gemini-2.5-flash";
  
  const conversationText = history
    .map((msg) => `${msg.sender.toUpperCase()}: ${msg.content}`)
    .join('\n');

  const prompt = `
    You are an expert sales AI agent for a company called "LeadFlow".
    Your goal is to be helpful, professional, and drive conversion.
    
    Context:
    Lead Name: ${leadName}
    Company: ${company}
    
    Conversation History:
    ${conversationText}
    
    Task:
    Draft the next response for the 'agent'. 
    Keep it concise (under 3 sentences unless complex).
    If the user asks for pricing, ask for their requirements first.
    If they ask for a demo, propose a time.
  `;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return result.text || "I'm having trouble generating a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service.";
  }
};

export const analyzeLead = async (
  history: Message[],
  leadName: string
): Promise<{ score: number; summary: string; nextAction: string }> => {
  if (!apiKey) {
    return { score: 0, summary: "API Key missing", nextAction: "Check Config" };
  }

  const model = "gemini-2.5-flash";
  
  const conversationText = history
    .map((msg) => `${msg.sender.toUpperCase()}: ${msg.content}`)
    .join('\n');

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      score: {
        type: Type.NUMBER,
        description: "A lead qualification score from 0 to 100 based on intent and budget signals.",
      },
      summary: {
        type: Type.STRING,
        description: "A one sentence summary of the lead's needs.",
      },
      nextAction: {
        type: Type.STRING,
        description: "Recommended next step (e.g., 'Schedule Demo', 'Send Pricing').",
      },
    },
    required: ["score", "summary", "nextAction"],
  };

  const prompt = `
    Analyze this sales conversation for lead qualification.
    Lead Name: ${leadName}
    
    Conversation:
    ${conversationText}
  `;

  try {
    const result = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const jsonText = result.text;
    if (jsonText) {
        return JSON.parse(jsonText);
    }
    throw new Error("No text returned");

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return { score: 50, summary: "Analysis failed", nextAction: "Manual Review" };
  }
};