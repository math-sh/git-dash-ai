import { GoogleGenAI, Type } from "@google/genai";
import { ActivityStats, AnalysisResult, GitHubUser, RepoData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeGitHubStats = async (
  user: GitHubUser,
  stats: ActivityStats,
  topRepos: RepoData[]
): Promise<AnalysisResult> => {
  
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
    - Key Active Projects: ${JSON.stringify(topRepos.map(r => r.name + " (" + r.language + ")"))}
    
    Task:
    Provide a high-level executive summary designed to impress a manager or CTO.
    1. A summary paragraph focusing on Business Value, ROI, and reliability.
    2. 3 Key Strengths phrased as "Negotiation Leverage" (e.g., "High output justifies senior title", "Mentorship through reviews").
    3. 2 Areas for Growth framed professionally (e.g., "Increase visibility in architectural discussions").
    4. A "Developer Persona" that sounds professional and valuable (e.g., "The 10x Maintainer", "Senior Delivery Lead").
  `;

  try {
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
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      summary: "Unable to generate AI analysis at this time. Please ensure your API key is valid.",
      strengths: ["Strong data availability"],
      areasForImprovement: ["Retry analysis"],
      developerPersona: "The Professional"
    };
  }
};