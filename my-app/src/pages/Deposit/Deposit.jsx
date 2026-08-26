import { useState } from 'react';
import './Deposit.css';

function Deposit() {
  const [amount, setAmount] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [message, setMessage] = useState(null);

  // ========== НАЧАЛО МОКА ==========
  const mockBalance = 5000;
  // ========== КОНЕЦ МОКА ==========

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!amount || !cardNumber) {
      setMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }

    if (Number(amount) <= 0) {
      setMessage({ type: 'error', text: 'Amount must be positive' });
      return;
    }

    setMessage({ type: 'success', text: 'Deposit successful!' });
    setAmount('');
    setCardNumber('');
  };

  return (
    <div className="deposit-page">
      <div className="deposit-header">
        <h2 className="page-title">Deposit</h2>
        <div className="deposit-balance-inline">
          <span className="deposit-balance-label">Balance:</span>
          <span className="deposit-balance-value">${mockBalance.toLocaleString()}</span>
        </div>
      </div>

      <form className="deposit-form" onSubmit={handleSubmit}>
        <div className="deposit-field">
          <label className="deposit-label">Card Number</label>
          <input
            type="text"
            className="deposit-input"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </div>

        <div className="deposit-field">
          <label className="deposit-label">Amount</label>
          <input
            type="number"
            className="deposit-input"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
          />
        </div>

        <button type="submit" className="deposit-submit">
          Deposit
        </button>
      </form>

      {message && (
        <div className={`deposit-message ${message.type}`}>
          {message.type === 'success' ? '✓' : '✗'} {message.text}
        </div>
      )}
    </div>
  );
}

export default Deposit;