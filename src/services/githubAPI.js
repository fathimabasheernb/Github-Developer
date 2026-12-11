import axios from "axios";

const githubAPI = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
  },
});

// Cache successful API responses
const cache = new Map();

// Track requests already in progress
const pendingRequests = new Map();

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const cachedGet = async (url, params = {}) => {
  const query = new URLSearchParams(
    Object.entries(params).sort(([a], [b]) => a.localeCompare(b))
  ).toString();

  const key = `${url}?${query}`;

  // Return cached response if available
  const cached = cache.get(key);

  if (cached && Date.now() < cached.expiry) {
    console.log("GitHub cache hit:", key);
    return cached.data;
  }

  // Reuse an existing request instead of sending another
  if (pendingRequests.has(key)) {
    console.log("Reusing pending request:", key);
    return pendingRequests.get(key);
  }

  const request = githubAPI
    .get(url, { params })
    .then((response) => {
      cache.set(key, {
        data: response.data,
        expiry: Date.now() + CACHE_DURATION,
      });

      return response.data;
    })
    .finally(() => {
      pendingRequests.delete(key);
    });

  pendingRequests.set(key, request);

  return request;
};

// 1. Search developers
export const searchDevelopers = async (username, page = 1) => {
  return cachedGet("/search/users", {
    q: username,
    page,
    per_page: 10,
  });
};

// 2. Get developer profile
export const getDeveloperProfile = async (username) => {
  return cachedGet(`/users/${username}`);
};

// 3. Get developer repositories
export const getDeveloperRepositories = async (username) => {
  return cachedGet(`/users/${username}/repos`, {
    per_page: 100,
    sort: "updated",
  });
};

// 4. Get followers
export const getDeveloperFollowers = async (username) => {
  return cachedGet(`/users/${username}/followers`);
};

// 5. Get following
export const getDeveloperFollowing = async (username) => {
  return cachedGet(`/users/${username}/following`);
};

// 6. Get repository details
export const getRepositoryDetails = async (owner, repo) => {
  return cachedGet(`/repos/${owner}/${repo}`);
};

// 7. Get repository languages
export const getRepositoryLanguages = async (owner, repo) => {
  return cachedGet(`/repos/${owner}/${repo}/languages`);
};

// Clear cached responses when needed
export const clearGithubCache = () => {
  cache.clear();
  pendingRequests.clear();
};

export default githubAPI;