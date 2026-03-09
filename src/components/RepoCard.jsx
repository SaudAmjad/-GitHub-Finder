/**
 * RepoCard.jsx
 * Displays a single repository's info in a card format.
 */

/**
 * @param {Object} props
 * @param {Object} props.repo - A single repository object from the GitHub API
 * @param {number} props.index - Position in the list (used for staggered animation)
 */
function RepoCard({ repo, index }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="repo-card"
      style={{ animationDelay: `${index * 80}ms` }}
      aria-label={`View ${repo.name} repository`}
    >
      {/* Rank badge */}
      <div className="repo-rank">#{index + 1}</div>

      <div className="repo-content">
        {/* Repo name */}
        <h3 className="repo-name">
          <span className="repo-owner-slash">/</span>
          {repo.name}
        </h3>

        {/* Description — fallback if empty */}
        <p className="repo-description">
          {repo.description || '// no description provided'}
        </p>

        {/* Stats row */}
        <div className="repo-stats">
          <span className="repo-stat star-stat">
            <span className="stat-emoji">⭐</span>
            {repo.stargazers_count.toLocaleString()}
          </span>
          <span className="repo-stat fork-stat">
            <span className="stat-emoji">🍴</span>
            {repo.forks_count.toLocaleString()}
          </span>
          {/* Language badge if available */}
          {repo.language && (
            <span className="repo-lang">{repo.language}</span>
          )}
        </div>
      </div>

      {/* Arrow indicator */}
      <span className="repo-arrow">↗</span>
    </a>
  );
}

export default RepoCard;
