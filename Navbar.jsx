const Navbar = ({ activePage, setActivePage }) => {
  const navStyle = {
    backgroundColor: '#1e293b',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  };

  const getLinkStyle = (page) => ({
    color: activePage === page ? '#38bdf8' : '#f8fafc',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: activePage === page ? 'bold' : 'normal',
    marginLeft: '1.2rem',
  });

  return (
    <nav style={navStyle}>
      <h2 style={{ color: '#fff', fontSize: '1.3rem' }}>SplitEase 💸</h2>
      <div>
        <button style={getLinkStyle('home')} onClick={() => setActivePage('home')}>
          Dashboard
        </button>
        <button style={getLinkStyle('add')} onClick={() => setActivePage('add')}>
          Add Expense
        </button>
        <button style={getLinkStyle('summary')} onClick={() => setActivePage('summary')}>
          Settlement Summary
        </button>
      </div>
    </nav>
  );
};