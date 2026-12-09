const AddExpense = ({ members, onAddExpense, setActivePage }) => {
  return (
    <div>
      <ExpenseForm
        members={members}
        onAddExpense={onAddExpense}
        setActivePage={setActivePage}
      />
    </div>
  );
};