/**
 * RepoList.jsx
 * Renders the list of top repositories using RepoCard components.
 */

import RepoCard from './RepoCard.jsx';

/**
 * @param {Object} props
 * @param {Array} props.repos - Array of repository objects from the GitHub API
 */
function RepoList({ repos }) {
  // If the user has no public repos, show a friendly message
  if (!repos || repos.length === 0) {
    return (
      <div className="repos-section">
        <div className="section-header">
          <span className="section-tag">TOP_REPOS</span>
          <h3 className="section-title">Repositories</h3>
        </div>
        <p className="no-repos">// No public repositories found.</p>
      </div>
    );
  }

  return (
    <div className="repos-section">
      {/* Section header */}
      <div className="section-header">
        <span className="section-tag">TOP_REPOS</span>
        <h3 className="section-title">
          Top Repositories
          <span className="section-subtitle"> — sorted by stars</span>
        </h3>
      </div>

      {/* Grid of repo cards */}
      <div className="repos-grid">
        {repos.map((repo, index) => (
          <RepoCard key={repo.id} repo={repo} index={index} />
        ))}
      </div>
    </div>
  );
}

export default RepoList;
