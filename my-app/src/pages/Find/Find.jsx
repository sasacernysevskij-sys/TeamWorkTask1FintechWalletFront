import { useState } from 'react';
import './Find.css';

function Find() {
  const [searchType, setSearchType] = useState('id');
  const [searchValue, setSearchValue] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [message, setMessage] = useState(null);

  // ========== НАЧАЛО МОКА ==========
  const mockUsers = [
    { id: 228, username: 'TestName', email: 'test@test.com' },
    { id: 156, username: 'Alice', email: 'alice@example.com' },
    { id: 389, username: 'Bob', email: 'bob@example.com' },
    { id: 447, username: 'Charlie', email: 'charlie@example.com' },
    { id: 534, username: 'Diana', email: 'diana@example.com' },
  ];

  const mockTransactions = [
    { id: 101, type: 'Deposit', amount: 5000, status: 'COMPLETED' },
    { id: 102, type: 'Withdraw', amount: 2500, status: 'PENDING' },
    { id: 103, type: 'Transfer', amount: 7500, status: 'COMPLETED' },
    { id: 104, type: 'Deposit', amount: 3000, status: 'FAILED' },
    { id: 105, type: 'Transfer', amount: 6200, status: 'COMPLETED' },
  ];
  // ========== КОНЕЦ МОКА ==========

  const handleUserSearch = (e) => {
    e.preventDefault();
    
    if (!searchValue) {
      setMessage({ type: 'error', text: 'Please enter search value' });
      return;
    }

    let foundUser = null;
    
    switch (searchType) {
      case 'id':
        foundUser = mockUsers.find(user => user.id === Number(searchValue));
        break;
      case 'email':
        foundUser = mockUsers.find(user => user.email === searchValue);
        break;
      case 'username':
        foundUser = mockUsers.find(user => user.username === searchValue);
        break;
      default:
        break;
    }

    if (foundUser) {
      setMessage({ 
        type: 'success', 
        text: `User found: ID ${foundUser.id}, ${foundUser.username}, ${foundUser.email}` 
      });
    } else {
      setMessage({ type: 'error', text: 'User not found' });
    }
  };

  const handleTransactionSearch = (e) => {
    e.preventDefault();
    
    if (!transactionId) {
      setMessage({ type: 'error', text: 'Please enter transaction ID' });
      return;
    }

    const foundTransaction = mockTransactions.find(tx => tx.id === Number(transactionId));

    if (foundTransaction) {
      setMessage({ 
        type: 'success', 
        text: `Transaction found: ID ${foundTransaction.id}, ${foundTransaction.type}, $${foundTransaction.amount}, ${foundTransaction.status}` 
      });
    } else {
      setMessage({ type: 'error', text: 'Transaction not found' });
    }
  };

  return (
    <div className="find-page">
      <h2 className="page-title">Find</h2>

      <div className="find-grid">
        <div className="find-card">
          <h3 className="find-card-title">Search User</h3>
          <form className="find-form" onSubmit={handleUserSearch}>
            <div className="find-field">
              <label className="find-label">Search By</label>
              <select
                className="find-select"
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
              >
                <option value="id">ID</option>
                <option value="email">Email</option>
                <option value="username">Username</option>
              </select>
            </div>
            <div className="find-field">
              <label className="find-label">
                {searchType === 'id' ? 'User ID' : searchType === 'email' ? 'Email' : 'Username'}
              </label>
              <input
                type="text"
                className="find-input"
                placeholder={searchType === 'id' ? 'Enter user ID' : searchType === 'email' ? 'Enter email' : 'Enter username'}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
            </div>
            <button type="submit" className="find-submit">
              Search User
            </button>
          </form>
        </div>

        <div className="find-card">
          <h3 className="find-card-title">Search Transaction</h3>
          <form className="find-form" onSubmit={handleTransactionSearch}>
            <div className="find-field">
              <label className="find-label">Transaction ID</label>
              <input
                type="text"
                className="find-input"
                placeholder="Enter transaction ID"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
              />
            </div>
            <button type="submit" className="find-submit">
              Search Transaction
            </button>
          </form>
        </div>
      </div>

      {message && (
        <div className={`find-message ${message.type}`}>
          {message.type === 'success' ? '✓' : '✗'} {message.text}
        </div>
      )}
    </div>
  );
}

export default Find;