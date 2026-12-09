const Summary = ({ expenses, members }) => {
  const balances = {};
  members.forEach((member) => {
    balances[member] = 0;
  });

  expenses.forEach(({ amount, paidBy, splitBetween }) => {
    const share = amount / splitBetween.length;
    if (balances[paidBy] !== undefined) {
      balances[paidBy] += amount;
    }
    splitBetween.forEach((person) => {
      if (balances[person] !== undefined) {
        balances[person] -= share;
      }
    });
  });

  const debtors = [];
  const creditors = [];

  Object.entries(balances).forEach(([person, balance]) => {
    if (balance < -0.01) debtors.push({ person, amount: -balance });
    if (balance > 0.01) creditors.push({ person, amount: balance });
  });

  const settlements = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const settleAmount = Math.min(debtors[i].amount, creditors[j].amount);
    settlements.push({
      from: debtors[i].person,
      to: creditors[j].person,
      amount: settleAmount.toFixed(2),
    });

    debtors[i].amount -= settleAmount;
    creditors[j].amount -= settleAmount;

    if (debtors[i].amount < 0.01) i++;
    if (creditors[j].amount < 0.01) j++;
  }

  return (
    <div>
      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Net Balances</h3>
        {members.map((member) => {
          const bal = balances[member] || 0;
          return (
            <div
              key={member}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '0.6rem 0',
                borderBottom: '1px solid #eee',
              }}
            >
              <span><strong>{member}</strong></span>
              <span style={{ color: bal >= 0 ? '#16a34a' : '#dc2626', fontWeight: 'bold' }}>
                {bal >= 0 ? `Gets back ₹${bal.toFixed(2)}` : `Owes ₹${Math.abs(bal).toFixed(2)}`}
              </span>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem' }}>Suggested Settlements</h3>
        {settlements.length === 0 ? (
          <p style={{ color: '#64748b' }}>All settled up! No pending dues.</p>
        ) : (
          <ul style={{ listStyle: 'none' }}>
            {settlements.map((s, index) => (
              <li
                key={index}
                style={{
                  padding: '0.8rem',
                  background: '#f8fafc',
                  borderRadius: '6px',
                  marginBottom: '0.6rem',
                  borderLeft: '4px solid #16a34a',
                }}
              >
                <strong>{s.from}</strong> pays <strong>{s.to}</strong>{' '}
                <span style={{ color: '#16a34a', fontWeight: 'bold' }}>₹{s.amount}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};