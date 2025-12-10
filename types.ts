export interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string;
}

export interface RepoData {
  name: string;
  stargazers_count: number;
  language: string;
  description: string;
}

export interface ActivityStats {
  totalPRs: number;
  mergedPRs: number;
  totalIssues: number;
  totalReviews: number; // Inferred or fetched
  languages: { [key: string]: number };
  contributionsByMonth: { name: string; value: number }[];
}

export interface AnalysisResult {
  summary: string;
  strengths: string[];
  areasForImprovement: string[];
  developerPersona: string;
}

export enum AppState {
  LOGIN,
  FETCHING,
  ANALYZING,
  DASHBOARD,
  ERROR
}