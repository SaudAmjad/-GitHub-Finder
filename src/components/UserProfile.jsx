/**
 * UserProfile.jsx
 * Displays a GitHub user's profile card with avatar, bio, and stats.
 */

/**
 * @param {Object} props
 * @param {Object} props.user - The GitHub user data object from the API
 */
function UserProfile({ user }) {
  // Format the join date to a readable string
  const joinDate = new Date(user.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="profile-card">
      {/* Decorative corner tag */}
      <div className="card-tag">USER_PROFILE.json</div>

      <div className="profile-main">
        {/* Avatar section */}
        <div className="avatar-wrapper">
          <img
            src={user.avatar_url}
            alt={`${user.login}'s avatar`}
            className="avatar"
          />
          <div className="avatar-ring" />
        </div>

        {/* User info */}
        <div className="profile-info">
          <h2 className="profile-name">{user.name || user.login}</h2>
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-username"
          >
            @{user.login}
          </a>

          {/* Bio — only render if it exists */}
          {user.bio && (
            <p className="profile-bio">
              <span className="bio-quote">//</span> {user.bio}
            </p>
          )}

          {/* Meta info row */}
          <div className="profile-meta">
            {user.location && (
              <span className="meta-item">
                <span className="meta-icon">📍</span>
                {user.location}
              </span>
            )}
            <span className="meta-item">
              <span className="meta-icon">📅</span>
              Joined {joinDate}
            </span>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="stats-bar">
        <div className="stat">
          <span className="stat-value">{user.followers.toLocaleString()}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-value">{user.following.toLocaleString()}</span>
          <span className="stat-label">Following</span>
        </div>
        <div className="stat-divider" />
        <div className="stat">
          <span className="stat-value">{user.public_repos.toLocaleString()}</span>
          <span className="stat-label">Repos</span>
        </div>
      </div>

      {/* Link to GitHub profile */}
      <a
        href={user.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="profile-link-btn"
      >
        <span>Open GitHub Profile</span>
        <span className="link-arrow">→</span>
      </a>
    </div>
  );
}

export default UserProfile;
