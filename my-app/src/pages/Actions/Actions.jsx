import { useState } from 'react';
import './Actions.css';

function Actions() {
  const [banUserId, setBanUserId] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [newStatus, setNewStatus] = useState('PENDING');
  const [message, setMessage] = useState(null);

  const handleBanUser = (e) => {
    e.preventDefault();
    
    if (!banUserId) {
      setMessage({ type: 'error', text: 'Please enter User ID' });
      return;
    }

    setMessage({ type: 'success', text: `User ${banUserId} has been banned` });
    setBanUserId('');
  };

  const handleStatusChange = (e) => {
    e.preventDefault();
    
    if (!transactionId) {
      setMessage({ type: 'error', text: 'Please enter Transaction ID' });
      return;
    }

    setMessage({ 
      type: 'success', 
      text: `Transaction ${transactionId} status changed to ${newStatus}` 
    });
    setTransactionId('');
    setNewStatus('PENDING');
  };

  return (
    <div className="actions-page">
      <h2 className="page-title">Actions</h2>

      <div className="actions-grid">
        <div className="actions-card">
          <h3 className="actions-card-title">Ban User</h3>
          <form className="actions-form" onSubmit={handleBanUser}>
            <div className="actions-field">
              <label className="actions-label">User ID</label>
              <input
                type="text"
                className="actions-input"
                placeholder="Enter user ID"
                value={banUserId}
                onChange={(e) => setBanUserId(e.target.value)}
              />
            </div>
            <button type="submit" className="actions-submit ban-btn">
              Ban User
            </button>
          </form>
        </div>

        <div className="actions-card">
          <h3 className="actions-card-title">Change Transaction Status</h3>
          <form className="actions-form" onSubmit={handleStatusChange}>
            <div className="actions-field">
              <label className="actions-label">Transaction ID</label>
              <input
                type="text"
                className="actions-input"
                placeholder="Enter transaction ID"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
              />
            </div>
            <div className="actions-field">
              <label className="actions-label">New Status</label>
              <select
                className="actions-select"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="PENDING">PENDING</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="FAILED">FAILED</option>
              </select>
            </div>
            <button type="submit" className="actions-submit">
              Change Status
            </button>
          </form>
        </div>
      </div>

      {message && (
        <div className={`actions-message ${message.type}`}>
          {message.type === 'success' ? '✓' : '✗'} {message.text}
        </div>
      )}
    </div>
  );
}

export default Actions;