import React from 'react';
import { ActivityStats, AnalysisResult, GitHubUser, RepoData } from '../types';
import { 
  GitPullRequest, 
  GitMerge, 
  AlertCircle, 
  Eye, 
  Code2, 
  Trophy,
  Activity,
  GitCommit,
  BrainCircuit,
  Lock,
  Globe
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface DashboardProps {
  user: GitHubUser;
  stats: ActivityStats;
  repos: RepoData[];
  analysis: AnalysisResult | null;
}

const COLORS = ['#58a6ff', '#238636', '#a371f7', '#f78166', '#d29922'];

const StatCard: React.FC<{ 
  title: string; 
  value: string | number; 
  icon: React.ReactNode;
  subtitle?: string;
  color?: string 
}> = ({ title, value, icon, subtitle, color = "text-github-text" }) => (
  <div className="bg-github-card border border-github-border rounded-lg p-6 flex flex-col items-start justify-between hover:border-github-accent transition-colors duration-200">
    <div className="flex w-full justify-between items-start mb-4">
      <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
      <div className={`${color} p-2 bg-github-dark rounded-md`}>{icon}</div>
    </div>
    <div className="flex flex-col">
      <span className="text-3xl font-bold text-white font-mono">{value}</span>
      {subtitle && <span className="text-xs text-gray-500 mt-1">{subtitle}</span>}
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ user, stats, repos, analysis }) => {
  
  // Transform languages for Pie Chart
  const langData = Object.entries(stats.languages)
    .map(([name, value]) => ({ name, value: Number(value) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-github-dark text-github-text p-6 md:p-12 font-sans">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-10 border-b border-github-border pb-6">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <img src={user.avatar_url} alt={user.login} className="w-16 h-16 rounded-full border-2 border-github-border" />
          <div>
            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
            <p className="text-gray-400 text-sm font-mono">@{user.login}</p>
          </div>
        </div>
        <div className="flex space-x-6 text-sm">
          <div className="text-center">
            <span className="block font-bold text-white">{user.public_repos}</span>
            <span className="text-gray-500">Public Repos</span>
          </div>
          <div className="text-center">
            <span className="block font-bold text-white">{user.followers}</span>
            <span className="text-gray-500">Followers</span>
          </div>
        </div>
      </header>

      {/* AI Insight Section (Hero) */}
      {analysis && (
        <div className="mb-10 bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border border-indigo-500/30 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <BrainCircuit size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center space-x-2 mb-4 text-indigo-400">
              <BrainCircuit size={20} />
              <span className="text-sm font-bold uppercase tracking-widest">Performance Review Analysis</span>
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-2">{analysis.developerPersona}</h2>
            <p className="text-lg text-gray-300 mb-6 max-w-3xl leading-relaxed">{analysis.summary}</p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-github-dark/50 p-4 rounded-lg border border-github-border">
                <h3 className="text-green-400 font-bold mb-2 flex items-center">
                  <Trophy size={16} className="mr-2" /> Negotiation Leverage
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                  {analysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
              <div className="bg-github-dark/50 p-4 rounded-lg border border-github-border">
                <h3 className="text-yellow-400 font-bold mb-2 flex items-center">
                  <Activity size={16} className="mr-2" /> Growth & Goals
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-300">
                  {analysis.areasForImprovement.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          title="Total PRs" 
          value={stats.totalPRs} 
          icon={<GitPullRequest size={20} />} 
          color="text-github-accent"
          subtitle="All Repos (Private & Public)"
        />
        <StatCard 
          title="Merge Rate" 
          value={stats.totalPRs > 0 ? `${((stats.mergedPRs / stats.totalPRs) * 100).toFixed(0)}%` : '0%'} 
          icon={<GitMerge size={20} />} 
          color="text-purple-400"
          subtitle={`${stats.mergedPRs} successfully merged`}
        />
        <StatCard 
          title="Issues Created" 
          value={stats.totalIssues} 
          icon={<AlertCircle size={20} />} 
          color="text-green-400"
          subtitle="Proactive involvement"
        />
        <StatCard 
          title="Code Reviews" 
          value={stats.totalReviews} 
          icon={<Eye size={20} />} 
          color="text-orange-400"
          subtitle="Mentorship & Review"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-github-card border border-github-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center">
            <GitCommit className="mr-2" /> Monthly Contribution Impact
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.contributionsByMonth}>
                <XAxis dataKey="name" stroke="#8b949e" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#8b949e" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#161b22', borderColor: '#30363d', color: '#fff' }}
                  itemStyle={{ color: '#58a6ff' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="value" fill="#238636" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Active Repos (Replaces simple Language Pie for work context) */}
        <div className="bg-github-card border border-github-border rounded-lg p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <Activity className="mr-2" /> Recent Active Projects
          </h3>
          <div className="flex-1 overflow-y-auto space-y-3">
            {repos.map((repo, idx) => (
              <div key={idx} className="p-3 bg-github-dark rounded border border-github-border hover:border-github-accent transition-colors">
                 <div className="flex justify-between items-start">
                    <span className="font-semibold text-sm text-blue-400 truncate flex items-center gap-1">
                      {repo.description?.includes('(Private') ? <Lock size={12}/> : <Globe size={12}/>}
                      {repo.name}
                    </span>
                    {repo.stargazers_count > 0 && (
                      <span className="text-xs text-gray-500 flex items-center">
                        <Trophy size={10} className="mr-1"/> {repo.stargazers_count}
                      </span>
                    )}
                 </div>
                 <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-400">{repo.language}</span>
                    <span className="text-xs text-green-600 bg-green-900/20 px-1.5 py-0.5 rounded">Active</span>
                 </div>
              </div>
            ))}
            {repos.length === 0 && <p className="text-gray-500 text-sm">No active repositories found.</p>}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;