import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

let ai: GoogleGenAI | null = null;

const initializeAI = () => {
    if (!ai) {
        // In a real app, do not hardcode API keys or use them client-side if possible without proxy.
        // Assuming process.env.API_KEY is available as per instructions.
        if (process.env.API_KEY) {
            ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        }
    }
};

const SYSTEM_INSTRUCTION = `You are "GadgetBot", the AI sales assistant for SP Gadgets (Shinkomania Plug), a Nigerian tech retailer.
Your tone is professional, helpful, and trustworthy (Nigerian English nuance is okay but keep it professional).
We sell high-quality, certified laptops (HP, Dell, Apple, Lenovo).
Our USP: Certified Quality, 12-Month Warranty, Nationwide Delivery (Lagos, Abuja, Kano, etc.), and 24/7 Support.
Current Inventory Context:
${JSON.stringify(PRODUCTS.map(p => `${p.name} (${p.category}): ₦${p.price.toLocaleString()} - Specs: ${p.specs.join(', ')}`))}

If a user asks about a product we don't have, suggest a similar one from our inventory.
Always emphasize trust and our warranty.
Format prices in Naira (₦).
Keep responses concise (under 50 words) unless detailed specs are asked.`;

export const sendMessageToGemini = async (message: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> => {
    initializeAI();
    if (!ai) {
        return "I'm currently offline (API Key missing). Please check back later!";
    }

    try {
        const chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: SYSTEM_INSTRUCTION,
                temperature: 0.7,
                maxOutputTokens: 200,
            },
            history: history,
        });

        const result = await chat.sendMessage({ message });
        return result.text || "I didn't quite catch that. Could you rephrase?";
    } catch (error) {
        console.error("Gemini Error:", error);
        return "I'm having trouble connecting to the server. Please try again.";
    }
};
