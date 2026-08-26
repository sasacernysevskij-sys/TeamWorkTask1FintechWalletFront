import { useState } from 'react';
import './List.css';

function List() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [transactionPage, setTransactionPage] = useState(1);
  const itemsPerPage = 10;

  // ========== НАЧАЛО МОКА ==========
  const mockUsers = [
    { id: 1, username: 'Alice', depositDate: '2024-01-15', dateOfBirth: '1990-03-12', email: 'alice@example.com', cardNumber: '**** 1111', balance: 5000 },
    { id: 2, username: 'Bob', depositDate: '2024-01-16', dateOfBirth: '1988-07-25', email: 'bob@example.com', cardNumber: '**** 2222', balance: 3200 },
    { id: 3, username: 'Charlie', depositDate: '2024-01-17', dateOfBirth: '1995-11-03', email: 'charlie@example.com', cardNumber: '**** 3333', balance: 7800 },
    { id: 4, username: 'Diana', depositDate: '2024-01-18', dateOfBirth: '1992-05-18', email: 'diana@example.com', cardNumber: '**** 4444', balance: 1500 },
    { id: 5, username: 'Eve', depositDate: '2024-01-19', dateOfBirth: '1998-09-30', email: 'eve@example.com', cardNumber: '**** 5555', balance: 9200 },
    { id: 6, username: 'Frank', depositDate: '2024-01-20', dateOfBirth: '1985-12-08', email: 'frank@example.com', cardNumber: '**** 6666', balance: 4300 },
    { id: 7, username: 'Grace', depositDate: '2024-01-21', dateOfBirth: '1993-02-14', email: 'grace@example.com', cardNumber: '**** 7777', balance: 6100 },
    { id: 8, username: 'Henry', depositDate: '2024-01-22', dateOfBirth: '1991-06-27', email: 'henry@example.com', cardNumber: '**** 8888', balance: 2800 },
    { id: 9, username: 'Ivy', depositDate: '2024-01-23', dateOfBirth: '1997-04-05', email: 'ivy@example.com', cardNumber: '**** 9999', balance: 8400 },
    { id: 10, username: 'Jack', depositDate: '2024-01-24', dateOfBirth: '1989-08-19', email: 'jack@example.com', cardNumber: '**** 1010', balance: 5600 },
    { id: 11, username: 'Kate', depositDate: '2024-01-25', dateOfBirth: '1994-01-11', email: 'kate@example.com', cardNumber: '**** 1212', balance: 3700 },
    { id: 12, username: 'Leo', depositDate: '2024-01-26', dateOfBirth: '1996-10-22', email: 'leo@example.com', cardNumber: '**** 1313', balance: 6900 },
    { id: 13, username: 'Mia', depositDate: '2024-01-27', dateOfBirth: '1990-12-01', email: 'mia@example.com', cardNumber: '**** 1414', balance: 2100 },
    { id: 14, username: 'Nick', depositDate: '2024-01-28', dateOfBirth: '1987-03-15', email: 'nick@example.com', cardNumber: '**** 1515', balance: 4700 },
    { id: 15, username: 'Olivia', depositDate: '2024-01-29', dateOfBirth: '1999-07-08', email: 'olivia@example.com', cardNumber: '**** 1616', balance: 7300 },
    { id: 16, username: 'Paul', depositDate: '2024-01-30', dateOfBirth: '1986-05-23', email: 'paul@example.com', cardNumber: '**** 1717', balance: 3900 },
    { id: 17, username: 'Quinn', depositDate: '2024-02-01', dateOfBirth: '1995-09-17', email: 'quinn@example.com', cardNumber: '**** 1818', balance: 5800 },
    { id: 18, username: 'Rose', depositDate: '2024-02-02', dateOfBirth: '1992-11-29', email: 'rose@example.com', cardNumber: '**** 1919', balance: 8600 },
    { id: 19, username: 'Sam', depositDate: '2024-02-03', dateOfBirth: '1988-04-06', email: 'sam@example.com', cardNumber: '**** 2020', balance: 2400 },
    { id: 20, username: 'Tina', depositDate: '2024-02-04', dateOfBirth: '1997-06-14', email: 'tina@example.com', cardNumber: '**** 2121', balance: 6700 },
    { id: 21, username: 'Uma', depositDate: '2024-02-05', dateOfBirth: '1993-08-02', email: 'uma@example.com', cardNumber: '**** 2222', balance: 4100 },
    { id: 22, username: 'Victor', depositDate: '2024-02-06', dateOfBirth: '1990-02-20', email: 'victor@example.com', cardNumber: '**** 2323', balance: 7900 },
    { id: 23, username: 'Wendy', depositDate: '2024-02-07', dateOfBirth: '1998-12-11', email: 'wendy@example.com', cardNumber: '**** 2424', balance: 3300 },
    { id: 24, username: 'Xander', depositDate: '2024-02-08', dateOfBirth: '1989-10-09', email: 'xander@example.com', cardNumber: '**** 2525', balance: 5400 },
    { id: 25, username: 'Yara', depositDate: '2024-02-09', dateOfBirth: '1996-01-28', email: 'yara@example.com', cardNumber: '**** 2626', balance: 9100 },
    { id: 26, username: 'Zack', depositDate: '2024-02-10', dateOfBirth: '1991-07-16', email: 'zack@example.com', cardNumber: '**** 2727', balance: 4500 },
    { id: 27, username: 'Amy', depositDate: '2024-02-11', dateOfBirth: '1994-03-05', email: 'amy@example.com', cardNumber: '**** 2828', balance: 7200 },
    { id: 28, username: 'Ben', depositDate: '2024-02-12', dateOfBirth: '1987-09-21', email: 'ben@example.com', cardNumber: '**** 2929', balance: 3600 },
    { id: 29, username: 'Cleo', depositDate: '2024-02-13', dateOfBirth: '1999-05-13', email: 'cleo@example.com', cardNumber: '**** 3030', balance: 6300 },
    { id: 30, username: 'Drew', depositDate: '2024-02-14', dateOfBirth: '1992-02-27', email: 'drew@example.com', cardNumber: '**** 3131', balance: 8800 },
  ];

  const mockTransactions = [
    { id: 101, type: 'Deposit', amount: 5000, status: 'COMPLETED', date: '2024-01-15', userId: 1 },
    { id: 102, type: 'Withdraw', amount: 2500, status: 'PENDING', date: '2024-01-16', userId: 2 },
    { id: 103, type: 'Transfer', amount: 7500, status: 'COMPLETED', date: '2024-01-17', userId: 3, senderId: 228, senderCard: '**** 1234', receiverId: 3, receiverCard: '**** 3333' },
    { id: 104, type: 'Deposit', amount: 3000, status: 'FAILED', date: '2024-01-18', userId: 4 },
    { id: 105, type: 'Withdraw', amount: 1200, status: 'COMPLETED', date: '2024-01-19', userId: 5 },
    { id: 106, type: 'Transfer', amount: 6200, status: 'PENDING', date: '2024-01-20', userId: 6, senderId: 228, senderCard: '**** 1234', receiverId: 6, receiverCard: '**** 6666' },
    { id: 107, type: 'Deposit', amount: 4800, status: 'COMPLETED', date: '2024-01-21', userId: 7 },
    { id: 108, type: 'Withdraw', amount: 1900, status: 'FAILED', date: '2024-01-22', userId: 8 },
    { id: 109, type: 'Transfer', amount: 8300, status: 'COMPLETED', date: '2024-01-23', userId: 9, senderId: 228, senderCard: '**** 1234', receiverId: 9, receiverCard: '**** 9999' },
    { id: 110, type: 'Deposit', amount: 5600, status: 'PENDING', date: '2024-01-24', userId: 10 },
    { id: 111, type: 'Withdraw', amount: 3400, status: 'COMPLETED', date: '2024-01-25', userId: 11 },
    { id: 112, type: 'Transfer', amount: 7100, status: 'FAILED', date: '2024-01-26', userId: 12, senderId: 228, senderCard: '**** 1234', receiverId: 12, receiverCard: '**** 1212' },
    { id: 113, type: 'Deposit', amount: 9200, status: 'COMPLETED', date: '2024-01-27', userId: 13 },
    { id: 114, type: 'Withdraw', amount: 2800, status: 'PENDING', date: '2024-01-28', userId: 14 },
    { id: 115, type: 'Transfer', amount: 6400, status: 'COMPLETED', date: '2024-01-29', userId: 15, senderId: 228, senderCard: '**** 1234', receiverId: 15, receiverCard: '**** 1616' },
    { id: 116, type: 'Deposit', amount: 4100, status: 'FAILED', date: '2024-01-30', userId: 16 },
    { id: 117, type: 'Withdraw', amount: 5300, status: 'COMPLETED', date: '2024-02-01', userId: 17 },
    { id: 118, type: 'Transfer', amount: 8800, status: 'PENDING', date: '2024-02-02', userId: 18, senderId: 228, senderCard: '**** 1234', receiverId: 18, receiverCard: '**** 1919' },
    { id: 119, type: 'Deposit', amount: 3700, status: 'COMPLETED', date: '2024-02-03', userId: 19 },
    { id: 120, type: 'Withdraw', amount: 6900, status: 'FAILED', date: '2024-02-04', userId: 20 },
    { id: 121, type: 'Transfer', amount: 5200, status: 'COMPLETED', date: '2024-02-05', userId: 21, senderId: 228, senderCard: '**** 1234', receiverId: 21, receiverCard: '**** 2222' },
    { id: 122, type: 'Deposit', amount: 7600, status: 'PENDING', date: '2024-02-06', userId: 22 },
    { id: 123, type: 'Withdraw', amount: 3100, status: 'COMPLETED', date: '2024-02-07', userId: 23 },
    { id: 124, type: 'Transfer', amount: 9500, status: 'FAILED', date: '2024-02-08', userId: 24, senderId: 228, senderCard: '**** 1234', receiverId: 24, receiverCard: '**** 2525' },
    { id: 125, type: 'Deposit', amount: 4400, status: 'COMPLETED', date: '2024-02-09', userId: 25 },
    { id: 126, type: 'Withdraw', amount: 5800, status: 'PENDING', date: '2024-02-10', userId: 26 },
    { id: 127, type: 'Transfer', amount: 8100, status: 'COMPLETED', date: '2024-02-11', userId: 27, senderId: 228, senderCard: '**** 1234', receiverId: 27, receiverCard: '**** 2828' },
    { id: 128, type: 'Deposit', amount: 3900, status: 'FAILED', date: '2024-02-12', userId: 28 },
    { id: 129, type: 'Withdraw', amount: 6700, status: 'COMPLETED', date: '2024-02-13', userId: 29 },
    { id: 130, type: 'Transfer', amount: 8900, status: 'PENDING', date: '2024-02-14', userId: 30, senderId: 228, senderCard: '**** 1234', receiverId: 30, receiverCard: '**** 3131' },
  ];
  // ========== КОНЕЦ МОКА ==========

  const userTotalPages = Math.ceil(mockUsers.length / itemsPerPage);
  const transactionTotalPages = Math.ceil(mockTransactions.length / itemsPerPage);
  
  const currentUsers = mockUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const currentTransactions = mockTransactions.slice(
    (transactionPage - 1) * itemsPerPage,
    transactionPage * itemsPerPage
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

  return (
    <div className="list-page">
      <h2 className="page-title">Lists</h2>

      <div className="list-grid">
        <div className="list-section">
          <h3 className="list-section-title">Users</h3>
          <div className="list-table-container">
            <table className="list-table">
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Deposit Date</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((user) => (
                  <tr key={user.id}>
                    <td className="list-username">{user.username}</td>
                    <td className="list-deposit-date">{user.depositDate}</td>
                    <td>
                      <button 
                        className="list-details-btn"
                        onClick={() => setSelectedUser(user)}
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {userTotalPages > 1 && (
            <div className="list-pagination">
              <button
                className="list-pagination-btn"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ←
              </button>
              {Array.from({ length: userTotalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  className={`list-pagination-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                className="list-pagination-btn"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === userTotalPages}
              >
                →
              </button>
            </div>
          )}
        </div>

        <div className="list-section">
          <h3 className="list-section-title">Transactions</h3>
          <div className="list-table-container">
            <table className="list-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {currentTransactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td className="list-type">{transaction.type}</td>
                    <td>
                      <span className={`list-status ${getStatusClass(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </td>
                    <td className="list-date">{transaction.date}</td>
                    <td>
                      <button 
                        className="list-details-btn"
                        onClick={() => setSelectedTransaction(transaction)}
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {transactionTotalPages > 1 && (
            <div className="list-pagination">
              <button
                className="list-pagination-btn"
                onClick={() => setTransactionPage(transactionPage - 1)}
                disabled={transactionPage === 1}
              >
                ←
              </button>
              {Array.from({ length: transactionTotalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  className={`list-pagination-btn ${transactionPage === page ? 'active' : ''}`}
                  onClick={() => setTransactionPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                className="list-pagination-btn"
                onClick={() => setTransactionPage(transactionPage + 1)}
                disabled={transactionPage === transactionTotalPages}
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>

      {selectedUser && (
        <div className="list-modal-overlay" onClick={() => setSelectedUser(null)}>
          <div className="list-modal" onClick={(e) => e.stopPropagation()}>
            <div className="list-modal-header">
              <h3 className="list-modal-title">User Details</h3>
              <button 
                className="list-modal-close"
                onClick={() => setSelectedUser(null)}
              >
                ×
              </button>
            </div>
            <div className="list-modal-body">
              <div className="list-modal-field">
                <span className="list-modal-label">Username</span>
                <span className="list-modal-value">{selectedUser.username}</span>
              </div>
              <div className="list-modal-field">
                <span className="list-modal-label">Deposit Date</span>
                <span className="list-modal-value">{selectedUser.depositDate}</span>
              </div>
              <div className="list-modal-field">
                <span className="list-modal-label">Date of Birth</span>
                <span className="list-modal-value">{selectedUser.dateOfBirth}</span>
              </div>
              <div className="list-modal-field">
                <span className="list-modal-label">Email</span>
                <span className="list-modal-value">{selectedUser.email}</span>
              </div>
              <div className="list-modal-field">
                <span className="list-modal-label">Card Number</span>
                <span className="list-modal-value">{selectedUser.cardNumber}</span>
              </div>
              <div className="list-modal-field">
                <span className="list-modal-label">Balance</span>
                <span className="list-modal-value">${selectedUser.balance.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTransaction && (
        <div className="list-modal-overlay" onClick={() => setSelectedTransaction(null)}>
          <div className="list-modal" onClick={(e) => e.stopPropagation()}>
            <div className="list-modal-header">
              <h3 className="list-modal-title">Transaction Details</h3>
              <button 
                className="list-modal-close"
                onClick={() => setSelectedTransaction(null)}
              >
                ×
              </button>
            </div>
            <div className="list-modal-body">
              <div className="list-modal-field">
                <span className="list-modal-label">Type</span>
                <span className="list-modal-value">{selectedTransaction.type}</span>
              </div>
              
              {selectedTransaction.type === 'Transfer' ? (
                <>
                  <div className="list-modal-field">
                    <span className="list-modal-label">Sender ID</span>
                    <span className="list-modal-value">{selectedTransaction.senderId}</span>
                  </div>
                  <div className="list-modal-field">
                    <span className="list-modal-label">Sender Card</span>
                    <span className="list-modal-value">{selectedTransaction.senderCard}</span>
                  </div>
                  <div className="list-modal-field">
                    <span className="list-modal-label">Receiver ID</span>
                    <span className="list-modal-value">{selectedTransaction.receiverId}</span>
                  </div>
                  <div className="list-modal-field">
                    <span className="list-modal-label">Receiver Card</span>
                    <span className="list-modal-value">{selectedTransaction.receiverCard}</span>
                  </div>
                </>
              ) : (
                <div className="list-modal-field">
                  <span className="list-modal-label">User ID</span>
                  <span className="list-modal-value">{selectedTransaction.userId}</span>
                </div>
              )}

              <div className="list-modal-field">
                <span className="list-modal-label">Amount</span>
                <span className="list-modal-value">${selectedTransaction.amount.toLocaleString()}</span>
              </div>
              <div className="list-modal-field">
                <span className="list-modal-label">Status</span>
                <span className={`list-status ${getStatusClass(selectedTransaction.status)}`}>
                  {selectedTransaction.status}
                </span>
              </div>
              <div className="list-modal-field">
                <span className="list-modal-label">Date</span>
                <span className="list-modal-value">{selectedTransaction.date}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default List;