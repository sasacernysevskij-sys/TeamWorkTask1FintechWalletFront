import { useState } from 'react';
import './Withdraw.css';

function Withdraw() {
  const [amount, setAmount] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [message, setMessage] = useState(null);

  // ========== НАЧАЛО МОКА ==========
  const mockBalance = 5000;
  // ========== КОНЕЦ МОКА ==========

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const withdrawAmount = Number(amount);
    
    if (!amount || !cardNumber) {
      setMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }

    if (withdrawAmount <= 0) {
      setMessage({ type: 'error', text: 'Amount must be positive' });
      return;
    }

    if (withdrawAmount > mockBalance) {
      setMessage({ type: 'error', text: 'Insufficient funds' });
      return;
    }

    setMessage({ type: 'success', text: 'Withdrawal successful!' });
    setAmount('');
    setCardNumber('');
  };

  return (
    <div className="withdraw-page">
      <h2 className="page-title">Withdraw</h2>
      
      <div className="withdraw-card">
        <div className="withdraw-balance">
          <span className="withdraw-balance-label">Available Balance</span>
          <span className="withdraw-balance-value">${mockBalance.toLocaleString()}</span>
        </div>

        <form className="withdraw-form" onSubmit={handleSubmit}>
          <div className="withdraw-field">
            <label className="withdraw-label">Card Number</label>
            <input
              type="text"
              className="withdraw-input"
              placeholder="1234 5678 9012 3456"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
            />
          </div>

          <div className="withdraw-field">
            <label className="withdraw-label">Amount</label>
            <input
              type="number"
              className="withdraw-input"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0"
            />
          </div>

          <button type="submit" className="withdraw-submit">
            Withdraw
          </button>
        </form>

        {message && (
          <div className={`withdraw-message ${message.type}`}>
            {message.type === 'success' ? '✓' : '✗'} {message.text}
          </div>
        )}
      </div>
    </div>
  );
}

export default Withdraw;