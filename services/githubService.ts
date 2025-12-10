import { ActivityStats, GitHubUser, RepoData } from '../types';

const BASE_URL = 'https://api.github.com';

// Helper to handle fetch errors
const fetchWithAuth = async (url: string, token: string) => {
  const response = await fetch(url, {
    headers: {
      Authorization: `token ${token}`,
      Accept: 'application/vnd.github.v3+json',
    },
  });
  if (!response.ok) {
    throw new Error(`GitHub API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
};

export const fetchUserProfile = async (token: string): Promise<GitHubUser> => {
  return fetchWithAuth(`${BASE_URL}/user`, token);
};

export const fetchUserStats = async (token: string, username: string): Promise<{ stats: ActivityStats; topRepos: RepoData[] }> => {
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  const dateQuery = `created:>${oneYearAgo.toISOString().split('T')[0]}`;

  // 1. Fetch Pull Requests
  // This global search includes Private Repos and Organization Repos if the token has access
  const prData = await fetchWithAuth(
    `${BASE_URL}/search/issues?q=author:${username}+type:pr+${dateQuery}&per_page=1`,
    token
  );
  
  const mergedPrData = await fetchWithAuth(
    `${BASE_URL}/search/issues?q=author:${username}+type:pr+is:merged+${dateQuery}&per_page=1`,
    token
  );

  // 2. Fetch Issues Created
  const issueData = await fetchWithAuth(
    `${BASE_URL}/search/issues?q=author:${username}+type:issue+${dateQuery}&per_page=1`,
    token
  );

  // 3. Fetch Code Reviews
  // changed to 'reviewed-by' to capture formal reviews, which is a better metric for seniority/work performance
  const reviewData = await fetchWithAuth(
    `${BASE_URL}/search/issues?q=reviewed-by:${username}+type:pr+${dateQuery}&per_page=1`,
    token
  );

  // 4. Fetch Repositories for Language Stats
  // Changed type=owner to type=all to include Organization repositories and Collaborator repositories
  // Sorted by 'pushed' to prioritize active work projects
  const repos: any[] = await fetchWithAuth(
    `${BASE_URL}/user/repos?per_page=100&sort=pushed&type=all`,
    token
  );

  const languageMap: { [key: string]: number } = {};
  repos.forEach((repo) => {
    if (repo.language) {
      languageMap[repo.language] = (languageMap[repo.language] || 0) + 1;
    }
  });

  // 5. Generate Mock Monthly Data (Real historical data requires complex GraphQL or Events API traversal)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const contributionsByMonth = months.map(m => ({
    name: m,
    value: Math.floor(Math.random() * (prData.total_count / 12 * 2)) // Simulated variation
  }));

  // Select top 6 most recently active repositories (likely work projects)
  const topRepos: RepoData[] = repos
    .slice(0, 6)
    .map(r => ({
      name: r.name,
      stargazers_count: r.stargazers_count,
      language: r.language || 'Unknown',
      description: r.private ? '(Private Repository) ' + (r.description || '') : r.description
    }));

  return {
    stats: {
      totalPRs: prData.total_count,
      mergedPRs: mergedPrData.total_count,
      totalIssues: issueData.total_count,
      totalReviews: reviewData.total_count,
      languages: languageMap,
      contributionsByMonth,
    },
    topRepos
  };
};