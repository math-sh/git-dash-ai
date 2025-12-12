import express from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

// CORS para desenvolvimento local
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Endpoint de análise (espelha a serverless function)
app.post('/api/analyze', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY not configured in .env' });
  }

  try {
    const { user, stats, topRepos } = req.body;

    if (!user || !stats || !topRepos) {
      return res.status(400).json({ error: 'Missing required fields: user, stats, topRepos' });
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
    Analyze the GitHub activity for user "${user.login}" (${user.name}) over the last year.
    CONTEXT: The user wants to use this data for a PERFORMANCE REVIEW, SALARY NEGOTIATION, or BONUS request at their workplace.
    The data includes private organization repositories and work-related activity.

    Data:
    - Bio: ${user.bio}
    - Total PRs Created (Volume): ${stats.totalPRs}
    - Merged PRs (Impact/Success): ${stats.mergedPRs}
    - Issues Created (Initiative): ${stats.totalIssues}
    - Code Reviews Conducted (Mentorship/Seniority): ${stats.totalReviews}
    - Technology Stack: ${JSON.stringify(stats.languages)}
    - Key Active Projects: ${JSON.stringify(topRepos.map((r: any) => r.name + " (" + r.language + ")"))}
    
    Task:
    Provide a high-level executive summary designed to impress a manager or CTO.
    1. A summary paragraph focusing on Business Value, ROI, and reliability.
    2. 3 Key Strengths phrased as "Negotiation Leverage" (e.g., "High output justifies senior title", "Mentorship through reviews").
    3. 2 Areas for Growth framed professionally (e.g., "Increase visibility in architectural discussions").
    4. A "Developer Persona" that sounds professional and valuable (e.g., "The 10x Maintainer", "Senior Delivery Lead").
  `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            areasForImprovement: { type: Type.ARRAY, items: { type: Type.STRING } },
            developerPersona: { type: Type.STRING }
          },
          required: ["summary", "strengths", "areasForImprovement", "developerPersona"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    const result = JSON.parse(text);
    return res.status(200).json(result);

  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    return res.status(500).json({
      error: "Failed to analyze data",
      message: error.message || "Unknown error occurred"
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 API Server running on http://localhost:${PORT}`);
  console.log(`📊 Endpoint: POST http://localhost:${PORT}/api/analyze`);
});
