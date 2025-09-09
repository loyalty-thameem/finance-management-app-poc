type Bill = { name: string; amount: number; dueInDays: number };

const UpcomingBills = ({ bills }: { bills: Bill[] }) => (
  <div className="card bills-card">
    <h3>Upcoming Bills</h3>
    <ul>
      {bills.map((bill, index) => (
        <li key={index}>
          {bill.name}: ${bill.amount} due in {bill.dueInDays} days
        </li>
      ))}
    </ul>
  </div>
);

export default UpcomingBills;
