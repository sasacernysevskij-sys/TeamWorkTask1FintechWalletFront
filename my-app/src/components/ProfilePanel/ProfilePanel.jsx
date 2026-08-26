import { useState } from 'react';
import './ProfilePanel.css';
import AvatarPicker from '../AvatarPicker/AvatarPicker';

function ProfilePanel({ user, onClose, onAvatarChange, onUsernameChange, onPasswordChange }) {
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState(user.username);
  const [password, setPassword] = useState(user.password || 'password123');
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);

  const avatarSrc = user.avatar 
    ? `/src/images/Avatars/avatar${user.avatar}.jpg`
    : null;

  const cardNumber = user.cardNumber || '**** 1234';

  const handleAvatarSelect = (avatarId) => {
    onAvatarChange(avatarId);
    setShowAvatarPicker(false);
  };

  const handleUsernameEditClick = () => {
    setIsEditingUsername(true);
  };

  const handleUsernameSaveClick = () => {
    onUsernameChange(username);
    setIsEditingUsername(false);
  };

  const handlePasswordEditClick = () => {
    setIsEditingPassword(true);
  };

  const handlePasswordSaveClick = () => {
    onPasswordChange(password);
    setIsEditingPassword(false);
  };

  return (
    <>
      <div className="profile-panel">
        <div className="profile-header">
          <h2 className="profile-title">Profile</h2>
          <button className="profile-close" onClick={onClose}>×</button>
        </div>

        <div className="profile-avatar-section">
          {avatarSrc ? (
            <img 
              src={avatarSrc} 
              alt="Avatar" 
              className="profile-avatar"
              onClick={() => setShowAvatarPicker(true)}
            />
          ) : (
            <div 
              className="profile-avatar-placeholder"
              onClick={() => setShowAvatarPicker(true)}
            >
              {user.username.charAt(0).toUpperCase()}
            </div>
          )}
          <span className="avatar-change-hint">Click to change avatar</span>
        </div>

        <div className="profile-field">
          <label className="profile-label">Password</label>
          <div className="profile-input-group">
            <input 
              type={showPassword ? 'text' : 'password'}
              className="profile-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              readOnly={!isEditingPassword}
            />
            <button 
              className="profile-eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '👁' : '👁‍🗨'}
            </button>
            {isEditingPassword ? (
              <button className="profile-change-btn" onClick={handlePasswordSaveClick}>
                Save
              </button>
            ) : (
              <button className="profile-change-btn" onClick={handlePasswordEditClick}>
                Change
              </button>
            )}
          </div>
        </div>

        <div className="profile-field">
          <label className="profile-label">Username</label>
          <div className="profile-input-group">
            <input 
              type="text" 
              className="profile-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              readOnly={!isEditingUsername}
            />
            {isEditingUsername ? (
              <button className="profile-change-btn" onClick={handleUsernameSaveClick}>
                Save
              </button>
            ) : (
              <button className="profile-change-btn" onClick={handleUsernameEditClick}>
                Change
              </button>
            )}
          </div>
        </div>

        <div className="profile-field">
          <label className="profile-label">Card Number</label>
          <div className="profile-value">{cardNumber}</div>
        </div>

        <div className="profile-field">
          <label className="profile-label">Date of Birth</label>
          <div className="profile-value">{user.dateOfBirth}</div>
        </div>

        <div className="profile-field">
          <label className="profile-label">Balance</label>
          <div className="profile-value balance-value">$5,000</div>
        </div>

        <div className="profile-field">
          <label className="profile-label">Registration Date</label>
          <div className="profile-value">25.26.2026</div>
        </div>

        <button className="logout-button">
          Log out
        </button>
      </div>

      {showAvatarPicker && (
        <AvatarPicker onSelect={handleAvatarSelect} />
      )}
    </>
  );
}

export default ProfilePanel;