import { GoogleGenAI, Type } from "@google/genai";

// Serverless Function para Vercel
// Protege a chave da API do Gemini no backend
export default async function handler(req: any, res: any) {
  // Apenas aceita POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Validação da API key
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
  }

  try {
    const { user, stats, topRepos } = req.body;

    // Validação dos dados recebidos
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
    
    // Retorna o resultado com CORS headers para desenvolvimento local
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    return res.status(200).json(result);

  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    return res.status(500).json({
      error: "Failed to analyze data",
      message: error.message || "Unknown error occurred"
    });
  }
}
