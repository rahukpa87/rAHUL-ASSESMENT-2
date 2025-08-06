export const base_url = "https://api.github.com";

export const end_point = {
  user: (username) => `/users/${username}`,
  repos: (username) => `/users/${username}/repos`,
  search: (query) => `/search/users?q=${query}`,
  repodetails: (username, repo) => `/repos/${username}/${repo}`,
};