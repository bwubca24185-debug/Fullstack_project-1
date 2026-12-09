const Home = ({ expenses, members, onAddMember, onDeleteExpense, setActivePage }) => {
  const [newMember, setNewMember] = React.useState('');
  const [filterMember, setFilterMember] = React.useState('All');

  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);

  const filteredExpenses =
    filterMember === 'All'
      ? expenses
      : expenses.filter((exp) => exp.paidBy === filterMember);

  const handleMemberSubmit = (e) => {
    e.preventDefault();
    if (newMember.trim() && !members.includes(newMember.trim())) {
      onAddMember(newMember.trim());
      setNewMember('');
    }
  };

  return (
    <div>
      <div className="card">
        <h3 style={{ marginBottom: '0.8rem' }}>Group Members ({members.length})</h3>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {members.map((m) => (
            <span
              key={m}
              style={{
                background: '#dbeafe',
                color: '#1e40af',
                padding: '0.3rem 0.8rem',
                borderRadius: '15px',
                fontWeight: '600',
                fontSize: '0.9rem',
              }}
            >
              {m}
            </span>
          ))}
        </div>
        <form onSubmit={handleMemberSubmit} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            placeholder="Add new friend's name..."
            value={newMember}
            onChange={(e) => setNewMember(e.target.value)}
            style={{ flex: 1, padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' }}
          />
          <Button type="submit" variant="secondary">Add Member</Button>
        </form>
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Total Group Spending</p>
          <h2 style={{ color: '#0f172a' }}>₹{totalExpense.toFixed(2)}</h2>
        </div>

        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          <select
            value={filterMember}
            onChange={(e) => setFilterMember(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' }}
          >
            <option value="All">All Payers</option>
            {members.map((m) => (
              <option key={m} value={m}>Paid by {m}</option>
            ))}
          </select>
          <Button variant="primary" onClick={() => setActivePage('add')}>
            + Add Expense
          </Button>
        </div>
      </div>

      <h3 style={{ marginBottom: '1rem' }}>Recent Expenses</h3>
      {filteredExpenses.length === 0 ? (
        <p className="card" style={{ textAlign: 'center', color: '#64748b' }}>
          No expenses found. Click "+ Add Expense" to get started!
        </p>
      ) : (
        filteredExpenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDelete={onDeleteExpense}
          />
        ))
      )}
    </div>
  );
};