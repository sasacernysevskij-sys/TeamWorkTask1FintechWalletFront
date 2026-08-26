import { useState } from 'react';
import './App.css';
import AuthModal from './components/AuthModal/AuthModal';
import AvatarPicker from './components/AvatarPicker/AvatarPicker';
import TopLine from './components/TopLine/TopLine';
import ProfilePanel from './components/ProfilePanel/ProfilePanel';
import ChoosePanel from './components/ChoosePanel/ChoosePanel';
import Deposit from './pages/Deposit/Deposit';
import Withdraw from './pages/Withdraw/Withdraw';
import Transfer from './pages/Transfer/Transfer';
import History from './pages/History/History';
import Graphics from './pages/Graphics/Graphics';
import Actions from './pages/Actions/Actions';
import Find from './pages/Find/Find';
import List from './pages/List/List';
import skipAutorizeMock from './skipAutorizeMock';

function App() {
  const [showAuth, setShowAuth] = useState(true);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState(null);
  const [signUpData, setSignUpData] = useState(null);
  const [activePage, setActivePage] = useState('deposit');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [loadingDots, setLoadingDots] = useState('.');

  const handleSignUp = (formData) => {
    setSignUpData(formData);
    setShowAuth(false);
    setShowAvatarPicker(true);
  };

  const handleAvatarSelect = (avatarId) => {
    setUser({
      ...signUpData,
      avatar: avatarId
    });
    setShowAvatarPicker(false);
  };

  const handleSignIn = () => {
    setUser(skipAutorizeMock);
    setShowAuth(false);
  };

  const handleAvatarChange = (avatarId) => {
    setUser({
      ...user,
      avatar: avatarId
    });
  };

  const handleUsernameChange = (newUsername) => {
    setUser({
      ...user,
      username: newUsername
    });
  };

  const handlePasswordChange = (newPassword) => {
    setUser({
      ...user,
      password: newPassword
    });
  };

  const handleAdminModeChange = (isAdmin) => {
    setIsAdminMode(isAdmin);
    setActivePage(isAdmin ? 'graphics' : 'deposit');
  };

  const handleNavigate = (page) => {
    if (page === activePage) return;
    
    setIsPageLoading(true);
    
    let dots = '.';
    const dotsInterval = setInterval(() => {
      dots = dots.length >= 3 ? '.' : dots + '.';
      setLoadingDots(dots);
    }, 400);

    setTimeout(() => {
      clearInterval(dotsInterval);
      setActivePage(page);
      setIsPageLoading(false);
    }, 1500);
  };

  return (
    <div className="app">
      {showAuth && (
        <AuthModal 
          onClose={() => setShowAuth(false)} 
          onSignUp={handleSignUp}
          onSignIn={handleSignIn}
        />
      )}
      {showAvatarPicker && <AvatarPicker onSelect={handleAvatarSelect} />}
      {user && (
        <>
          <TopLine 
            user={user} 
            onMenuClick={() => setShowProfile(true)} 
            isAdminMode={isAdminMode}
            onAdminModeChange={handleAdminModeChange}
          />
          <ChoosePanel 
            activePage={activePage} 
            onNavigate={handleNavigate}
            isAdminMode={isAdminMode}
          />
          
          <div className="page-content">
            {isPageLoading ? (
              <div className="page-loading">
                <div className="page-loading-text">
                  loading{loadingDots}
                </div>
              </div>
            ) : (
              <>
                {!isAdminMode && activePage === 'deposit' && <Deposit />}
                {!isAdminMode && activePage === 'withdraw' && <Withdraw />}
                {!isAdminMode && activePage === 'transfer' && <Transfer />}
                {!isAdminMode && activePage === 'history' && <History />}
                {isAdminMode && activePage === 'graphics' && <Graphics />}
                {isAdminMode && activePage === 'actions' && <Actions />}
                {isAdminMode && activePage === 'find' && <Find />}
                {isAdminMode && activePage === 'list' && <List />}
              </>
            )}
          </div>

          {showProfile && (
            <ProfilePanel 
              user={user}
              onClose={() => setShowProfile(false)}
              onAvatarChange={handleAvatarChange}
              onUsernameChange={handleUsernameChange}
              onPasswordChange={handlePasswordChange}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;