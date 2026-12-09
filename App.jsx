function App() {
  const [activePage, setActivePage] = React.useState('home');

  const [members, setMembers] = React.useState(() => {
    const saved = localStorage.getItem('split_members');
    return saved ? JSON.parse(saved) : ['Rahul', 'Ananya', 'Sourav'];
  });

  const [expenses, setExpenses] = React.useState(() => {
    const saved = localStorage.getItem('split_expenses');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: 'Lunch at Restaurant',
            amount: 1200,
            paidBy: 'Rahul',
            splitBetween: ['Rahul', 'Ananya', 'Sourav'],
          },
          {
            id: 2,
            title: 'Uber Ride',
            amount: 450,
            paidBy: 'Ananya',
            splitBetween: ['Rahul', 'Ananya', 'Sourav'],
          },
        ];
  });

  React.useEffect(() => {
    localStorage.setItem('split_members', JSON.stringify(members));
  }, [members]);

  React.useEffect(() => {
    localStorage.setItem('split_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const handleAddMember = (name) => {
    setMembers((prev) => [...prev, name]);
  };

  const handleAddExpense = (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <div className="container">
        {activePage === 'home' && (
          <Home
            expenses={expenses}
            members={members}
            onAddMember={handleAddMember}
            onDeleteExpense={handleDeleteExpense}
            setActivePage={setActivePage}
          />
        )}
        {activePage === 'add' && (
          <AddExpense
            members={members}
            onAddExpense={handleAddExpense}
            setActivePage={setActivePage}
          />
        )}
        {activePage === 'summary' && (
          <Summary expenses={expenses} members={members} />
        )}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);