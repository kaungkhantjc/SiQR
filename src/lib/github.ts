/**
 * Fetches the star count for the SiQR repository from GitHub.
 * Uses a module-level promise to ensure the API is called only once per session.
 */
export const starsPromise: Promise<number> = fetch('https://api.github.com/repos/kaungkhantjc/SiQR')
  .then((res) => {
    if (!res.ok) throw new Error('GitHub API error');
    return res.json();
  })
  .then((data) => (typeof data.stargazers_count === 'number' ? data.stargazers_count : 0))
  .catch((err) => {
    console.error('Failed to fetch GitHub stars:', err);
    return 0;
  });
