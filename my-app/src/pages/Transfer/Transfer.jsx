import { useState } from 'react';
import './Transfer.css';

function Transfer() {
  const [cardNumber, setCardNumber] = useState('');
  const [receiverName, setReceiverName] = useState('');
  const [receiverEmail, setReceiverEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState(null);

  // ========== НАЧАЛО МОКА ==========
  const mockBalance = 5000;
  // ========== КОНЕЦ МОКА ==========

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const transferAmount = Number(amount);
    
    if (!cardNumber || !receiverName || !receiverEmail || !amount) {
      setMessage({ type: 'error', text: 'Please fill all fields' });
      return;
    }

    if (transferAmount <= 0) {
      setMessage({ type: 'error', text: 'Amount must be positive' });
      return;
    }

    if (transferAmount > mockBalance) {
      setMessage({ type: 'error', text: 'Insufficient funds' });
      return;
    }

    setMessage({ type: 'success', text: `Transfer to ${receiverName} successful!` });
    setCardNumber('');
    setReceiverName('');
    setReceiverEmail('');
    setAmount('');
  };

  return (
    <div className="transfer-page">
      <div className="transfer-header">
        <h2 className="page-title">Transfer</h2>
        <div className="transfer-balance-inline">
          <span className="transfer-balance-label">Balance:</span>
          <span className="transfer-balance-value">${mockBalance.toLocaleString()}</span>
        </div>
      </div>

      <form className="transfer-form" onSubmit={handleSubmit}>
        <div className="transfer-field">
          <label className="transfer-label">Card Number</label>
          <input
            type="text"
            className="transfer-input"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
          />
        </div>

        <div className="transfer-field">
          <label className="transfer-label">Receiver Name</label>
          <input
            type="text"
            className="transfer-input"
            placeholder="Enter receiver name"
            value={receiverName}
            onChange={(e) => setReceiverName(e.target.value)}
          />
        </div>

        <div className="transfer-field">
          <label className="transfer-label">Receiver Email</label>
          <input
            type="email"
            className="transfer-input"
            placeholder="example@email.com"
            value={receiverEmail}
            onChange={(e) => setReceiverEmail(e.target.value)}
          />
        </div>

        <div className="transfer-field">
          <label className="transfer-label">Amount</label>
          <input
            type="number"
            className="transfer-input"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
          />
        </div>

        <button type="submit" className="transfer-submit">
          Transfer
        </button>
      </form>

      {message && (
        <div className={`transfer-message ${message.type}`}>
          {message.type === 'success' ? '✓' : '✗'} {message.text}
        </div>
      )}
    </div>
  );
}

export default Transfer;