import { useState } from 'react';
import './TopLine.css';
import skipAutorizeMock from '../../skipAutorizeMock';

function TopLine({ user, onMenuClick, isAdminMode, onAdminModeChange }) {
  const currentUser = user || skipAutorizeMock;
  const [showLoading, setShowLoading] = useState(false);
  const [loadingDots, setLoadingDots] = useState('.');

  const avatarSrc = currentUser.avatar 
    ? `/src/images/Avatars/avatar${currentUser.avatar}.jpg`
    : null;

  const handleAdminClick = () => {
    setShowLoading(true);
    
    let dots = '.';
    const dotsInterval = setInterval(() => {
      dots = dots.length >= 3 ? '.' : dots + '.';
      setLoadingDots(dots);
    }, 500);

    setTimeout(() => {
      clearInterval(dotsInterval);
      setShowLoading(false);
      onAdminModeChange(!isAdminMode);
    }, 2000);
  };

  return (
    <>
      <div className="topline">
        <div className="topline-left">
          <img src="/src/images/wallet.png" alt="Wallet" className="topline-wallet-icon" />
          <span className="topline-balance">$5,000</span>
        </div>
        <div className="topline-right">
          <div className="topline-user">
            <button className="admin-button" onClick={handleAdminClick}>
              <span className="admin-text">{isAdminMode ? 'return' : 'admin'}</span>
              <span className="admin-arrows">
                <span className="admin-arrow-up">→</span>
                <span className="admin-arrow-down">←</span>
              </span>
            </button>
            {avatarSrc ? (
              <img src={avatarSrc} alt="Avatar" className="topline-avatar" />
            ) : (
              <div className="topline-avatar-placeholder">
                {currentUser.username.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="topline-info">
              <span className="topline-username">{currentUser.username}</span>
              <span className="topline-birthdate">{currentUser.dateOfBirth}</span>
            </div>
          </div>
          <div className="topline-divider"></div>
          <button className="burger-button" onClick={onMenuClick}>
            <span className="burger-line"></span>
            <span className="burger-line"></span>
            <span className="burger-line"></span>
          </button>
        </div>
      </div>

      {showLoading && (
        <div className="loading-overlay">
          <div className="loading-text">
            loading{loadingDots}
          </div>
        </div>
      )}
    </>
  );
}

export default TopLine;