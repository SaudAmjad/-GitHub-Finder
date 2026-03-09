/**
 * githubApi.js
 * Centralized service for all GitHub API calls.
 * Using the public GitHub REST API (no auth required for basic usage).
 */

const BASE_URL = 'https://api.github.com';

/**
 * Fetches a GitHub user's profile data.
 * @param {string} username - The GitHub username to look up
 * @returns {Promise<Object>} - User profile object
 */
export async function fetchUser(username) {
  const response = await fetch(`${BASE_URL}/users/${username}`);

  // If the user doesn't exist, GitHub returns a 404
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('User not found');
    }
    if (response.status === 403) {
      throw new Error('API rate limit exceeded. Please try again later.');
    }
    throw new Error(`GitHub API error: ${response.status}`);
  }

  return response.json();
}

/**
 * Fetches the public repositories for a GitHub user.
 * Sorted by stars (most starred first), limited to top 5.
 * @param {string} username - The GitHub username
 * @returns {Promise<Array>} - Array of repository objects
 */
export async function fetchRepos(username) {
  // Fetch repos sorted by stars descending, get top 5
  const response = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=stars&direction=desc&per_page=5`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('User not found');
    }
    throw new Error(`Failed to fetch repositories: ${response.status}`);
  }

  return response.json();
}
