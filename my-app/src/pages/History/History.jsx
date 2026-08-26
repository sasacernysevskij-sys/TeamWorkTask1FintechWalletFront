import { useState } from 'react';
import './History.css';

function History() {
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // ========== НАЧАЛО МОКА ==========
  const mockTransactions = [
    { id: 1, type: 'Deposit', cardNumber: '**** 1234', amount: 1000, status: 'COMPLETED', date: '2024-01-15' },
    { id: 2, type: 'Withdraw', cardNumber: '**** 1234', amount: 500, status: 'PENDING', date: '2024-01-16' },
    { id: 3, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 5678', receiverName: 'Alice', receiverEmail: 'alice@example.com', amount: 750, status: 'FAILED', date: '2024-01-17' },
    { id: 4, type: 'Deposit', cardNumber: '**** 1234', amount: 2500, status: 'COMPLETED', date: '2024-01-18' },
    { id: 5, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 9012', receiverName: 'Bob', receiverEmail: 'bob@example.com', amount: 300, status: 'COMPLETED', date: '2024-01-19' },
    { id: 6, type: 'Withdraw', cardNumber: '**** 1234', amount: 1200, status: 'FAILED', date: '2024-01-20' },
    { id: 7, type: 'Deposit', cardNumber: '**** 1234', amount: 800, status: 'COMPLETED', date: '2024-01-21' },
    { id: 8, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 3456', receiverName: 'Charlie', receiverEmail: 'charlie@example.com', amount: 1500, status: 'PENDING', date: '2024-01-22' },
    { id: 9, type: 'Withdraw', cardNumber: '**** 1234', amount: 2000, status: 'COMPLETED', date: '2024-01-23' },
    { id: 10, type: 'Deposit', cardNumber: '**** 1234', amount: 600, status: 'FAILED', date: '2024-01-24' },
    { id: 11, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 7890', receiverName: 'Diana', receiverEmail: 'diana@example.com', amount: 450, status: 'COMPLETED', date: '2024-01-25' },
    { id: 12, type: 'Withdraw', cardNumber: '**** 1234', amount: 900, status: 'PENDING', date: '2024-01-26' },
    { id: 13, type: 'Deposit', cardNumber: '**** 1234', amount: 3000, status: 'COMPLETED', date: '2024-01-27' },
    { id: 14, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 2345', receiverName: 'Eve', receiverEmail: 'eve@example.com', amount: 1100, status: 'FAILED', date: '2024-01-28' },
    { id: 15, type: 'Withdraw', cardNumber: '**** 1234', amount: 700, status: 'COMPLETED', date: '2024-01-29' },
    { id: 16, type: 'Deposit', cardNumber: '**** 1234', amount: 1800, status: 'PENDING', date: '2024-01-30' },
    { id: 17, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 6789', receiverName: 'Frank', receiverEmail: 'frank@example.com', amount: 950, status: 'COMPLETED', date: '2024-02-01' },
    { id: 18, type: 'Withdraw', cardNumber: '**** 1234', amount: 1300, status: 'FAILED', date: '2024-02-02' },
    { id: 19, type: 'Deposit', cardNumber: '**** 1234', amount: 2200, status: 'COMPLETED', date: '2024-02-03' },
    { id: 20, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 1122', receiverName: 'Grace', receiverEmail: 'grace@example.com', amount: 650, status: 'PENDING', date: '2024-02-04' },
    { id: 21, type: 'Withdraw', cardNumber: '**** 1234', amount: 800, status: 'COMPLETED', date: '2024-02-05' },
    { id: 22, type: 'Deposit', cardNumber: '**** 1234', amount: 1500, status: 'FAILED', date: '2024-02-06' },
    { id: 23, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 3344', receiverName: 'Henry', receiverEmail: 'henry@example.com', amount: 2000, status: 'COMPLETED', date: '2024-02-07' },
    { id: 24, type: 'Withdraw', cardNumber: '**** 1234', amount: 1100, status: 'PENDING', date: '2024-02-08' },
    { id: 25, type: 'Deposit', cardNumber: '**** 1234', amount: 2800, status: 'COMPLETED', date: '2024-02-09' },
    { id: 26, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 5566', receiverName: 'Ivy', receiverEmail: 'ivy@example.com', amount: 850, status: 'FAILED', date: '2024-02-10' },
    { id: 27, type: 'Withdraw', cardNumber: '**** 1234', amount: 1600, status: 'COMPLETED', date: '2024-02-11' },
    { id: 28, type: 'Deposit', cardNumber: '**** 1234', amount: 900, status: 'PENDING', date: '2024-02-12' },
    { id: 29, type: 'Transfer', yourCard: '**** 1234', receiverCard: '**** 7788', receiverName: 'Jack', receiverEmail: 'jack@example.com', amount: 1250, status: 'COMPLETED', date: '2024-02-13' },
    { id: 30, type: 'Withdraw', cardNumber: '**** 1234', amount: 750, status: 'FAILED', date: '2024-02-14' },
  ];
  // ========== КОНЕЦ МОКА ==========

  const totalPages = Math.ceil(mockTransactions.length / itemsPerPage);
  
  const currentTransactions = mockTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusClass = (status) => {
    switch (status) {
      case 'COMPLETED':
        return 'status-completed';
      case 'PENDING':
        return 'status-pending';
      case 'FAILED':
        return 'status-failed';
      default:
        return '';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="history-page">
      <h2 className="page-title">Transaction History</h2>

      <div className="history-grid">
        {currentTransactions.map((transaction) => (
          <div key={transaction.id} className="history-item">
            <div className="history-item-top">
              <span className="history-type">{transaction.type}</span>
              <span className={`history-status ${getStatusClass(transaction.status)}`}>
                {transaction.status}
              </span>
            </div>
            <div className="history-item-bottom">
              <span className="history-date">{formatDate(transaction.date)}</span>
              <button
                className="history-details-btn"
                onClick={() => setSelectedTransaction(transaction)}
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="history-pagination">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ←
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
              onClick={() => handlePageChange(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            →
          </button>
        </div>
      )}

      {selectedTransaction && (
        <div className="history-modal-overlay" onClick={() => setSelectedTransaction(null)}>
          <div className="history-modal" onClick={(e) => e.stopPropagation()}>
            <div className="history-modal-header">
              <h3 className="history-modal-title">Transaction Details</h3>
              <button
                className="history-modal-close"
                onClick={() => setSelectedTransaction(null)}
              >
                ×
              </button>
            </div>

            <div className="history-modal-body">
              <div className="history-modal-field">
                <span className="history-modal-label">Type</span>
                <span className="history-modal-value">{selectedTransaction.type}</span>
              </div>

              {selectedTransaction.type === 'Deposit' && (
                <>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Card Number</span>
                    <span className="history-modal-value">{selectedTransaction.cardNumber}</span>
                  </div>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Amount</span>
                    <span className="history-modal-value">${selectedTransaction.amount}</span>
                  </div>
                </>
              )}

              {selectedTransaction.type === 'Withdraw' && (
                <>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Card Number</span>
                    <span className="history-modal-value">{selectedTransaction.cardNumber}</span>
                  </div>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Amount</span>
                    <span className="history-modal-value">${selectedTransaction.amount}</span>
                  </div>
                </>
              )}

              {selectedTransaction.type === 'Transfer' && (
                <>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Your Card</span>
                    <span className="history-modal-value">{selectedTransaction.yourCard}</span>
                  </div>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Receiver Card</span>
                    <span className="history-modal-value">{selectedTransaction.receiverCard}</span>
                  </div>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Receiver Name</span>
                    <span className="history-modal-value">{selectedTransaction.receiverName}</span>
                  </div>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Receiver Email</span>
                    <span className="history-modal-value">{selectedTransaction.receiverEmail}</span>
                  </div>
                  <div className="history-modal-field">
                    <span className="history-modal-label">Amount</span>
                    <span className="history-modal-value">${selectedTransaction.amount}</span>
                  </div>
                </>
              )}

              <div className="history-modal-field">
                <span className="history-modal-label">Status</span>
                <span className={`history-status ${getStatusClass(selectedTransaction.status)}`}>
                  {selectedTransaction.status}
                </span>
              </div>

              <div className="history-modal-field">
                <span className="history-modal-label">Date</span>
                <span className="history-modal-value">{formatDate(selectedTransaction.date)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default History;