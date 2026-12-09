const ExpenseItem = ({ expense, onDelete }) => {
  const splitAmount = (expense.amount / expense.splitBetween.length).toFixed(2);

  return (
    <div className="itemCard">
      <div className="details">
        <h4>{expense.title}</h4>
        <p className="meta">
          Paid by <strong>{expense.paidBy}</strong> • Split among:{' '}
          {expense.splitBetween.join(', ')} (₹{splitAmount}/person)
        </p>
      </div>
      <div className="rightSection">
        <span className="amount">₹{expense.amount.toFixed(2)}</span>
        <Button variant="danger" onClick={() => onDelete(expense.id)}>
          Delete
        </Button>
      </div>
    </div>
  );
};