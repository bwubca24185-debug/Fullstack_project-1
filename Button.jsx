const Button = ({ children, onClick, type = 'button', variant = 'primary' }) => {
  const baseStyle = {
    padding: '0.6rem 1.2rem',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'opacity 0.2s',
  };

  const variants = {
    primary: { backgroundColor: '#2563eb', color: '#fff' },
    danger: { backgroundColor: '#dc2626', color: '#fff' },
    secondary: { backgroundColor: '#64748b', color: '#fff' },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      style={{ ...baseStyle, ...variants[variant] }}
    >
      {children}
    </button>
  );
};