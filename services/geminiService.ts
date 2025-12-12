import { ActivityStats, AnalysisResult, GitHubUser, RepoData } from "../types";

/**
 * Chama a Serverless Function da Vercel para análise
 * A chave da API do Gemini fica protegida no backend
 */
export const analyzeGitHubStats = async (
  user: GitHubUser,
  stats: ActivityStats,
  topRepos: RepoData[]
): Promise<AnalysisResult> => {
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user,
        stats,
        topRepos
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API Error: ${response.status}`);
    }

    const result = await response.json();
    return result as AnalysisResult;

  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    return {
      summary: "Unable to generate AI analysis at this time. Please check your connection and try again.",
      strengths: ["Strong data availability"],
      areasForImprovement: ["Retry analysis"],
      developerPersona: "The Professional"
    };
  }
};