type Goal = { label: string; saved: number; target: number };

const GoalTracker = ({ goal }: { goal: Goal }) => {
  const progress = (goal.saved / goal.target) * 100;
  return (
    <div className="card goal-card">
      <h3>{goal.label}</h3>
      <div className="progress-bar">
        <div className="progress" style={{ width: progress + "%" }}></div>
      </div>
      <p>${goal.saved.toFixed()} of ${goal.target.toLocaleString()}</p>
    </div>
  );
};

export default GoalTracker;
