// Service for fetching developer profile details and repo info from GitHub
const GITHUB_API_BASE = 'https://api.github.com';

export const githubService = {
  getUserProfile: async (username) => {
    const res = await fetch(`${GITHUB_API_BASE}/users/${username}`);
    if (!res.ok) throw new Error('Failed to fetch GitHub profile');
    return res.json();
  },
  getUserRepos: async (username) => {
    const res = await fetch(`${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=10`);
    if (!res.ok) throw new Error('Failed to fetch GitHub repositories');
    return res.json();
  }
};
