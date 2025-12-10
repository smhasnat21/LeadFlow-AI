import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Message, BehavioralData } from "../types";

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
  leadName: string,
  behavioralData?: BehavioralData
): Promise<{ score: number; summary: string; nextAction: string }> => {
  if (!apiKey) {
    return { score: 0, summary: "API Key missing", nextAction: "Check Config" };
  }

  const model = "gemini-2.5-flash";
  
  const conversationText = history
    .map((msg) => `${msg.sender.toUpperCase()}: ${msg.content}`)
    .join('\n');

  const behavioralContext = behavioralData ? `
    Digital Engagement Signals:
    - Page Views: ${behavioralData.pageViews}
    - Time on Site: ${behavioralData.timeOnSite}
    - Downloads: ${behavioralData.downloads.join(', ') || 'None'}
    - Key Pages Visited: ${behavioralData.pagesVisited.join(', ')}
  ` : 'Digital Engagement Signals: None available (passive lead).';

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      score: {
        type: Type.NUMBER,
        description: "A lead qualification score from 0 to 100 based on intent signals from conversation and website behavior.",
      },
      summary: {
        type: Type.STRING,
        description: "A concise summary explaining the score, referencing specific behavioral signals (e.g. 'High score due to pricing page visit and whitepaper download').",
      },
      nextAction: {
        type: Type.STRING,
        description: "Recommended next step (e.g., 'Schedule Demo', 'Send Pricing', 'Nurture').",
      },
    },
    required: ["score", "summary", "nextAction"],
  };

  const prompt = `
    Analyze this sales conversation and digital engagement data for lead qualification.
    
    Lead Context:
    Name: ${leadName}
    
    ${behavioralContext}
    
    Conversation History:
    ${conversationText}
    
    Scoring Criteria:
    - Assign higher scores (80-100) for high intent signals: visiting pricing/features pages, downloading whitepapers/case studies, high page view counts (>5), and positive conversation sentiment (asking for demo, pricing).
    - Moderate scores (50-79) for general inquiries, fewer page views, or early stage research.
    - Lower scores (<50) for vague inquiries, low engagement (low time on site), or unrelated questions.
    
    Task:
    Provide a JSON response with the score, summary, and next action.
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