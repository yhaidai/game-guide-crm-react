import React, { useState, useEffect } from 'react';
import { useAppState, actions } from '../../context/AppStateContext';

export default function ProfilePage() {
  const { state, dispatch } = useAppState();
  const admin = state.currentAdmin;

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [profilePicture, setProfilePicture] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (admin) {
      setDisplayName(admin.displayName || '');
      setEmail(admin.email || '');
      setBio(admin.bio || '');
      setProfilePicture(admin.profilePicture || '');
    }
  }, [admin]);

  const handleSave = (e) => {
    e.preventDefault();
    dispatch(actions.updateProfile({ displayName, email, bio, profilePicture }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  if (!admin) return null;

  return (
    <div className="profile-page">
      <h1>My Profile</h1>
      <div className="profile-layout">
        <div className="profile-card">
          <div className="profile-avatar-section">
            {profilePicture ? (
              <img src={profilePicture} alt={displayName || admin.username} className="profile-avatar-large" />
            ) : (
              <div className="profile-avatar-large profile-avatar-placeholder">
                {(displayName || admin.username).charAt(0).toUpperCase()}
              </div>
            )}
            <div className="profile-identity">
              <h2>{displayName || admin.username}</h2>
              <span className="profile-username">@{admin.username}</span>
              {email && <span className="profile-email">{email}</span>}
            </div>
          </div>
          {bio && <p className="profile-bio-preview">{bio}</p>}
          <div className="profile-stats">
            <div className="profile-stat">
              <span className="profile-stat-value">
                {(state.games || []).filter((g) => g.createdBy === admin.id).length}
              </span>
              <span className="profile-stat-label">Games</span>
            </div>
            <div className="profile-stat">
              <span className="profile-stat-value">
                {(state.guides || []).filter((g) => g.createdBy === admin.id).length}
              </span>
              <span className="profile-stat-label">Guides</span>
            </div>
          </div>
        </div>

        <div className="admin-card profile-form-card">
          <h3>Edit Profile</h3>
          <form onSubmit={handleSave} className="admin-form">
            <div>
              <label htmlFor="profile-picture">Profile picture URL</label>
              <input
                id="profile-picture"
                value={profilePicture}
                onChange={(e) => setProfilePicture(e.target.value)}
                placeholder="https://example.com/avatar.jpg"
              />
            </div>
            <div>
              <label htmlFor="profile-display-name">Display name</label>
              <input
                id="profile-display-name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your display name"
              />
            </div>
            <div>
              <label htmlFor="profile-email">Email</label>
              <input
                id="profile-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="profile-bio">Bio</label>
              <textarea
                id="profile-bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell others about yourself..."
                rows={4}
              />
            </div>
            <div className="profile-save-row">
              <button type="submit">Save changes</button>
              {saved && <span className="profile-saved-msg">Profile saved!</span>}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
