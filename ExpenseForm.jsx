const ExpenseForm = ({ members, onAddExpense, setActivePage }) => {
  const [title, setTitle] = React.useState('');
  const [amount, setAmount] = React.useState('');
  const [paidBy, setPaidBy] = React.useState(members[0] || '');
  const [splitBetween, setSplitBetween] = React.useState(members);

  const handleCheckboxChange = (member) => {
    setSplitBetween((prev) =>
      prev.includes(member)
        ? prev.filter((m) => m !== member)
        : [...prev, member]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || Number(amount) <= 0 || splitBetween.length === 0) {
      alert('Please enter valid details and select at least one person to split with.');
      return;
    }

    onAddExpense({
      id: Date.now(),
      title: title.trim(),
      amount: parseFloat(amount),
      paidBy,
      splitBetween,
    });

    setActivePage('home');
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: '1rem' }}>Add New Shared Expense</h3>

      <div className="form-group">
        <label>Expense Description</label>
        <input
          type="text"
          placeholder="e.g., Dinner, Cab Fare, Groceries"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Amount (₹)</label>
        <input
          type="number"
          min="1"
          step="0.01"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label>Paid By</label>
        <select value={paidBy} onChange={(e) => setPaidBy(e.target.value)}>
          {members.map((member) => (
            <option key={member} value={member}>
              {member}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Split Equally Between</label>
        <div className="checkbox-group">
          {members.map((member) => (
            <label key={member} className="checkbox-item">
              <input
                type="checkbox"
                checked={splitBetween.includes(member)}
                onChange={() => handleCheckboxChange(member)}
              />
              {member}
            </label>
          ))}
        </div>
      </div>

      <Button type="submit" variant="primary">
        Save Expense
      </Button>
    </form>
  );
};