import { useState } from 'react';
import './AuthModal.css';

function AuthModal({ onClose, onSignUp, onSignIn }) {
  const [activeTab, setActiveTab] = useState('signin');
  const [keepSignedIn, setKeepSignedIn] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    dateOfBirth: '',
    password: '',
    cardNumber: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (activeTab === 'signin') {
      onSignIn();
    } else {
      onSignUp(formData);
    }
  };

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="auth-tabs">
          <button
            className={`auth-tab ${activeTab === 'signin' ? 'active' : ''}`}
            onClick={() => setActiveTab('signin')}
          >
            Sign In
          </button>
          <button
            className={`auth-tab ${activeTab === 'signup' ? 'active' : ''}`}
            onClick={() => setActiveTab('signup')}
          >
            Sign Up
          </button>
        </div>

        {activeTab === 'signin' ? (
          <div className="auth-form">
            <div className="input-group">
              <label className="input-label">Username</label>
              <input 
                type="text" 
                className="auth-input" 
                name="username"
                value={formData.username}
                onChange={handleInputChange}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Password</label>
              <input 
                type="password" 
                className="auth-input" 
                name="password"
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>
        ) : (
          <div className="auth-form">
            <div className="input-group">
              <label className="input-label">Email</label>
              <input 
                type="email" 
                className="auth-input" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Username</label>
              <input 
                type="text" 
                className="auth-input" 
                name="username"
                value={formData.username}
                onChange={handleInputChange}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Date of Birth</label>
              <input 
                type="date" 
                className="auth-input" 
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleInputChange}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Card Number</label>
              <input 
                type="text" 
                className="auth-input" 
                name="cardNumber"
                placeholder="1234 5678 9012 3456"
                value={formData.cardNumber}
                onChange={handleInputChange}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Password</label>
              <input 
                type="password" 
                className="auth-input" 
                name="password"
                value={formData.password}
                onChange={handleInputChange}
              />
            </div>
          </div>
        )}

        <label className="keep-signed">
          <input
            type="checkbox"
            checked={keepSignedIn}
            onChange={() => setKeepSignedIn(!keepSignedIn)}
          />
          <span className="checkmark"></span>
          Keep me signed in
        </label>

        <button className="auth-submit" onClick={handleSubmit}>
          {activeTab === 'signin' ? 'Sign In' : 'Sign Up'}
        </button>

        <div className="auth-divider"></div>

        <button className="forgot-password">Forgot password?</button>
      </div>
    </div>
  );
}

export default AuthModal;