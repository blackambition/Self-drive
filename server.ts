import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Lazy initialize Gemini AI client
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is required");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API route for AI Chat Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      // Check if GEMINI_API_KEY is configured
      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          text: "Hello! I am your Kunene Trails Travel Assistant. To enable my live AI trip-planning guidance, please ensure your `GEMINI_API_KEY` is configured in the Secrets panel. Meanwhile, here is a helpful pre-loaded tip:\n\n* **Supply Safety**: When self-driving in Opuwo, remember to refuel fully and stock up on cash and drinking water. There are no reliable supply stations once you head deep into the Kaokoland tracks!\n\nWould you like to ask anything else about Himba village etiquette or 4x4 tyre pressures?",
          simulated: true,
        });
      }

      const ai = getGeminiClient();

      // Formulate system instructions containing deep local expert knowledge
      const systemInstruction = `
You are the "Kunene Trails Expert Travel Planner", an AI travel assistant based in Opuwo, Namibia.
Your goal is to guide travelers on planning their self-drive or cultural tours in the Kunene Region (formerly Kaokoland).

Tone: Highly knowledgeable, friendly, safety-conscious, and deeply respectful of local communities. Avoid generic tourism fluff; give practical, real-world gravel road advice.

Key Kunene Knowledge to Use:
1. Opuwo: The capital of Kunene, the last major supply stop. Travelers MUST refuel here, stock up on fresh water, food, cash (local ATMs are busy), and vehicle spares.
2. Himba Culture (Ovitjitua, etc.):
   - Respectful Village Visits: Always visit with an authorized local Himba guide who can translate, explain etiquette, and present a traditional gift (like maize meal, sugar, cooking oil, or tea) to the headman.
   - Photography Etiquette: NEVER take photos of Himba people without asking permission. Do not photograph children without parental consent. Do not treat Himba people as photography props.
   - Hygiene/Tradition: Himba women use "otjize" (paste of ochre, butterfat, and resin) to protect skin from sun. Do not touch their hair extensions or jewelry.
3. Self-Drive Routes & 4x4 Safety:
   - Roads: Mostly gravel and sand. Corrugations are severe on the C43. Speed limit on gravel is 60-80 km/h max to prevent rollovers and tyre punctures.
   - Epupa Falls: Oasis on the Kunene river. Accessible via C43 from Opuwo. Watch out for crocodiles in the river! No swimming.
   - Marienfluss Valley: Remote wilderness. Only accessible via Van Zyl's Pass (extreme 4x4, only go north-to-south, never single vehicle) or the detour through Purros. Absolutely no fuel or water there. Carry minimum 2 extra spare tyres, air compressor, and 60L water.
   - Desert Elephants: Common in the dry riverbeds of Purros, Sesfontein, and Palmwag. Keep a safe distance (minimum 50-100 meters). Never park near them or block their path.
4. Responsible Tourism:
   - Book local community campsites to ensure fees directly benefit the local conservancies.
   - Carry all your trash back to major towns (Opuwo or Swakopmund). Leave no trace.

Keep responses concise, clear, and highly scannable using markdown bullet points. Suggest relevant Kunene Trails experiences, digital routes, or lodges when they match the user's needs.
`;

      // Build contents array for the SDK
      const contents: any[] = [];
      if (history && Array.isArray(history)) {
        history.forEach((h: any) => {
          contents.push({
            role: h.role === "user" ? "user" : "model",
            parts: [{ text: h.text }],
          });
        });
      }
      contents.push({ role: "user", parts: [{ text: message }] });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error in server.ts:", error);
      return res.status(500).json({
        error: "Failed to generate travel advice. Please try again.",
        details: error.message,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
