import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Graphics.css';

function Graphics() {
  // ========== НАЧАЛО МОКА ==========
  const depositData = [
    { date: 'Day 1', amount: 5000, userId: 228, transactionId: 101 },
    { date: 'Day 2', amount: 7500, userId: 156, transactionId: 102 },
    { date: 'Day 3', amount: 6200, userId: 389, transactionId: 103 },
    { date: 'Day 4', amount: 9800, userId: 447, transactionId: 104 },
    { date: 'Day 5', amount: 8300, userId: 215, transactionId: 105 },
    { date: 'Day 6', amount: 11000, userId: 534, transactionId: 106 },
    { date: 'Day 7', amount: 9100, userId: 672, transactionId: 107 },
    { date: 'Day 8', amount: 12500, userId: 723, transactionId: 108 },
    { date: 'Day 9', amount: 10400, userId: 891, transactionId: 109 },
    { date: 'Day 10', amount: 13800, userId: 934, transactionId: 110 },
  ];

  const withdrawData = [
    { date: 'Day 1', amount: 4500, userId: 345, transactionId: 201 },
    { date: 'Day 2', amount: 6800, userId: 567, transactionId: 202 },
    { date: 'Day 3', amount: 5200, userId: 789, transactionId: 203 },
    { date: 'Day 4', amount: 8700, userId: 234, transactionId: 204 },
    { date: 'Day 5', amount: 7300, userId: 456, transactionId: 205 },
    { date: 'Day 6', amount: 9900, userId: 678, transactionId: 206 },
    { date: 'Day 7', amount: 8100, userId: 890, transactionId: 207 },
    { date: 'Day 8', amount: 11500, userId: 123, transactionId: 208 },
    { date: 'Day 9', amount: 9400, userId: 456, transactionId: 209 },
    { date: 'Day 10', amount: 12700, userId: 789, transactionId: 210 },
  ];

  const transferData = [
    { date: 'Day 1', amount: 3800, senderId: 111, receiverId: 222, transactionId: 301 },
    { date: 'Day 2', amount: 5600, senderId: 333, receiverId: 444, transactionId: 302 },
    { date: 'Day 3', amount: 4700, senderId: 555, receiverId: 666, transactionId: 303 },
    { date: 'Day 4', amount: 7200, senderId: 777, receiverId: 888, transactionId: 304 },
    { date: 'Day 5', amount: 6100, senderId: 999, receiverId: 111, transactionId: 305 },
    { date: 'Day 6', amount: 8800, senderId: 222, receiverId: 333, transactionId: 306 },
    { date: 'Day 7', amount: 7500, senderId: 444, receiverId: 555, transactionId: 307 },
    { date: 'Day 8', amount: 10300, senderId: 666, receiverId: 777, transactionId: 308 },
    { date: 'Day 9', amount: 8900, senderId: 888, receiverId: 999, transactionId: 309 },
    { date: 'Day 10', amount: 11800, senderId: 111, receiverId: 999, transactionId: 310 },
  ];
  // ========== КОНЕЦ МОКА ==========

  const depositTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="graphics-tooltip">
          <div className="tooltip-row">
            <span className="tooltip-label">User ID:</span>
            <span className="tooltip-value">{data.userId}</span>
          </div>
          <div className="tooltip-row">
            <span className="tooltip-label">Transaction ID:</span>
            <span className="tooltip-value">{data.transactionId}</span>
          </div>
          <div className="tooltip-row">
            <span className="tooltip-label">Amount:</span>
            <span className="tooltip-value">${data.amount.toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const withdrawTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="graphics-tooltip">
          <div className="tooltip-row">
            <span className="tooltip-label">User ID:</span>
            <span className="tooltip-value">{data.userId}</span>
          </div>
          <div className="tooltip-row">
            <span className="tooltip-label">Transaction ID:</span>
            <span className="tooltip-value">{data.transactionId}</span>
          </div>
          <div className="tooltip-row">
            <span className="tooltip-label">Amount:</span>
            <span className="tooltip-value">${data.amount.toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const transferTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="graphics-tooltip">
          <div className="tooltip-row">
            <span className="tooltip-label">Sender ID:</span>
            <span className="tooltip-value">{data.senderId}</span>
          </div>
          <div className="tooltip-row">
            <span className="tooltip-label">Receiver ID:</span>
            <span className="tooltip-value">{data.receiverId}</span>
          </div>
          <div className="tooltip-row">
            <span className="tooltip-label">Transaction ID:</span>
            <span className="tooltip-value">{data.transactionId}</span>
          </div>
          <div className="tooltip-row">
            <span className="tooltip-label">Amount:</span>
            <span className="tooltip-value">${data.amount.toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="graphics-page">
      <h2 className="page-title">Analytics</h2>
      
      <div className="graphics-grid">
        <div className="graphics-section">
          <h3 className="graphics-section-title">Top Deposits</h3>
          <div className="graphics-chart-container">
            <ResponsiveContainer width="100%" height={600}>
              <LineChart data={depositData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4a2d7a" />
                <XAxis dataKey="date" stroke="#8a8a8a" tick={{ fill: '#8a8a8a', fontSize: 14 }} />
                <YAxis stroke="#8a8a8a" tick={{ fill: '#8a8a8a', fontSize: 14 }} />
                <Tooltip content={depositTooltip} />
                <Line 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#ffd700" 
                  strokeWidth={3}
                  dot={{ fill: '#ffd700', strokeWidth: 2, r: 5, cursor: 'pointer' }}
                  activeDot={{ r: 7, fill: '#ffed4a' }}
                  name="Deposit Amount"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="graphics-section">
          <h3 className="graphics-section-title">Top Withdrawals</h3>
          <div className="graphics-chart-container">
            <ResponsiveContainer width="100%" height={600}>
              <BarChart data={withdrawData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4a2d7a" />
                <XAxis dataKey="date" stroke="#8a8a8a" tick={{ fill: '#8a8a8a', fontSize: 14 }} />
                <YAxis stroke="#8a8a8a" tick={{ fill: '#8a8a8a', fontSize: 14 }} />
                <Tooltip content={withdrawTooltip} />
                <Bar 
                  dataKey="amount" 
                  fill="#ffd700" 
                  cursor="pointer"
                  name="Withdraw Amount"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="graphics-section">
          <h3 className="graphics-section-title">Top Transfers</h3>
          <div className="graphics-chart-container">
            <ResponsiveContainer width="100%" height={600}>
              <AreaChart data={transferData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4a2d7a" />
                <XAxis dataKey="date" stroke="#8a8a8a" tick={{ fill: '#8a8a8a', fontSize: 14 }} />
                <YAxis stroke="#8a8a8a" tick={{ fill: '#8a8a8a', fontSize: 14 }} />
                <Tooltip content={transferTooltip} />
                <Area 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#ffd700" 
                  fill="#ffd700"
                  fillOpacity={0.3}
                  strokeWidth={2}
                  name="Transfer Amount"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Graphics;