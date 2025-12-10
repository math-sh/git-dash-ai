import React, { useState } from 'react';
import { AppState, GitHubUser, ActivityStats, RepoData, AnalysisResult } from './types';
import { fetchUserProfile, fetchUserStats } from './services/githubService';
import { analyzeGitHubStats } from './services/geminiService';
import Dashboard from './components/Dashboard';
import { Terminal, Github, Loader2, KeyRound, Building2 } from 'lucide-react';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.LOGIN);
  const [token, setToken] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [stats, setStats] = useState<ActivityStats | null>(null);
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    setAppState(AppState.FETCHING);
    setError(null);

    try {
      // 1. Fetch GitHub Data
      const userProfile = await fetchUserProfile(token);
      setUser(userProfile);
      
      const { stats: userStats, topRepos } = await fetchUserStats(token, userProfile.login);
      setStats(userStats);
      setRepos(topRepos);

      // 2. Start Analysis
      setAppState(AppState.ANALYZING);
      const aiResult = await analyzeGitHubStats(userProfile, userStats, topRepos);
      setAnalysis(aiResult);

      setAppState(AppState.DASHBOARD);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch data');
      setAppState(AppState.ERROR);
    }
  };

  if (appState === AppState.DASHBOARD && user && stats) {
    return <Dashboard user={user} stats={stats} repos={repos} analysis={analysis} />;
  }

  return (
    <div className="min-h-screen bg-github-dark flex flex-col items-center justify-center p-4 font-sans text-github-text">
      <div className="w-full max-w-md bg-github-card border border-github-border rounded-xl shadow-2xl p-8">
        
        <div className="flex justify-center mb-6">
          <div className="bg-github-dark p-4 rounded-full border border-github-border">
            <Github size={48} className="text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-white mb-2 font-mono">GitDash AI</h1>
        <p className="text-center text-gray-500 mb-8">Career & Performance Analytics</p>

        {appState === AppState.LOGIN && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300 flex items-center">
                <KeyRound size={16} className="mr-2" />
                GitHub Personal Access Token
              </label>
              <input
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="w-full bg-github-dark border border-github-border text-white px-4 py-3 rounded-md focus:outline-none focus:border-github-accent focus:ring-1 focus:ring-github-accent transition-all font-mono text-sm"
                placeholder="ghp_xxxxxxxxxxxx"
                required
              />
              <div className="text-xs text-gray-500 bg-github-dark p-3 rounded border border-github-border">
                <p className="mb-2"><strong className="text-gray-300">For Workplace Metrics:</strong></p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Ensure <code>repo</code> and <code>user</code> scopes are checked.</li>
                  <li>If your company uses SSO, <strong>Enable SSO</strong> for your token in GitHub settings.</li>
                </ul>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-github-success hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition-colors flex items-center justify-center"
            >
              <Building2 size={18} className="mr-2" />
              Analyze Work & Personal Data
            </button>
          </form>
        )}

        {(appState === AppState.FETCHING || appState === AppState.ANALYZING) && (
          <div className="text-center py-8 space-y-4">
            <Loader2 size={48} className="animate-spin text-github-accent mx-auto" />
            <div>
              <h3 className="text-lg font-bold text-white">
                {appState === AppState.FETCHING ? 'Fetching Organization Data...' : 'Generating Performance Review...'}
              </h3>
              <p className="text-sm text-gray-500 font-mono mt-2">
                {appState === AppState.FETCHING 
                  ? '> git fetch --all --orgs --private' 
                  : '> gemini evaluate --salary-negotiation'}
              </p>
            </div>
          </div>
        )}

        {appState === AppState.ERROR && (
          <div className="text-center py-6">
            <div className="text-red-500 mb-4 font-mono bg-red-900/20 p-3 rounded text-sm break-words">
              Error: {error}
            </div>
            <button
              onClick={() => setAppState(AppState.LOGIN)}
              className="text-github-accent hover:underline text-sm font-bold"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 text-center text-gray-600 text-xs">
        <p>Built with React, Gemini 2.5 Flash, and Tailwind.</p>
        <p className="mt-1">Securely processes your token in-browser.</p>
      </div>
    </div>
  );
}

export default App;