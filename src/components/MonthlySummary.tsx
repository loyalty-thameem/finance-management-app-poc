const MonthlySummary = ({ income, expenses }: { income: number; expenses: number }) => (
  <div className="card summary-card">
    <h3>Monthly Summary</h3>
    <p>Income: ${income.toFixed()}</p>
    <p>Expenses: ${expenses.toLocaleString()}</p>
  </div>
);

export default MonthlySummary;
