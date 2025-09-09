import React from "react";
import { useNavigate } from "react-router-dom";

type Action = { label: string; action: string };

const QuickActions = ({ actions }: { actions: Action[] }) => {
  const navigate = useNavigate();

  const handleAction = (action: string) => {
    switch (action) {
      case "addIncome":
        navigate("/income");
        break;
      case "addExpense":
        navigate("/expenses");
        break;
      case "payBill":
        navigate("/bills");
        break;
      default:
        console.warn("Unknown action:", action);
    }
  };

  return (
    <div className="card actions-card">
      <h3>Quick Actions</h3>
      <div className="actions">
        {actions.map((a, index) => (
          <button key={index} onClick={() => handleAction(a.action)}>
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
