import './ChoosePanel.css';

const menuItems = [
  { id: 'deposit', label: 'Deposit', icon: '*' },
  { id: 'withdraw', label: 'Withdraw', icon: '*' },
  { id: 'transfer', label: 'Transfer', icon: '*' },
  { id: 'history', label: 'History', icon: '*' },
];

const adminMenuItems = [
  { id: 'graphics', label: 'Graphics', icon: '*' },
  { id: 'actions', label: 'Actions', icon: '*' },
  { id: 'find', label: 'Find', icon: '*' },
  { id: 'list', label: 'List', icon: '*' },
];

function ChoosePanel({ activePage, onNavigate, isAdminMode }) {
  const items = isAdminMode ? adminMenuItems : menuItems;

  return (
    <div className="choose-panel">
      <div className="choose-menu">
        {items.map((item) => (
          <button
            key={item.id}
            className={`choose-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="choose-icon">{item.icon}</span>
            <span className="choose-label">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ChoosePanel;