import { useState } from 'react';
import './AvatarPicker.css';

const avatars = [
  { id: 1, src: '/src/images/Avatars/avatar1.jpg' },
  { id: 2, src: '/src/images/Avatars/avatar2.jpg' },
  { id: 3, src: '/src/images/Avatars/avatar3.jpg' },
  { id: 4, src: '/src/images/Avatars/avatar4.jpg' },
  { id: 5, src: '/src/images/Avatars/avatar5.jpg' },
  { id: 6, src: '/src/images/Avatars/avatar6.jpg' },
];

function AvatarPicker({ onSelect }) {
  const [selectedAvatar, setSelectedAvatar] = useState(null);

  const handleSelect = (avatarId) => {
    setSelectedAvatar(avatarId);
  };

  return (
    <div className="avatar-overlay">
      <div className="avatar-panel">
        <h2 className="avatar-title">Choose your avatar</h2>
        <div className="avatar-grid">
          {avatars.map((avatar) => (
            <div
              key={avatar.id}
              className={`avatar-item ${selectedAvatar === avatar.id ? 'selected' : ''}`}
              onClick={() => handleSelect(avatar.id)}
            >
              <img src={avatar.src} alt={`Avatar ${avatar.id}`} />
            </div>
          ))}
        </div>
        <button 
          className="avatar-submit"
          disabled={!selectedAvatar}
          onClick={() => onSelect(selectedAvatar)}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

export default AvatarPicker;