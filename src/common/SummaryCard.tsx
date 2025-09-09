import React from "react";

interface Props {
  income: number;
  expenses: number;
  balance: number;
}

const SummaryCard = ({ income, expenses, balance }:Props) => (
  <div className="summary">
    <p><strong>Total Income:</strong> ₹{income}</p>
    <p><strong>Total Expenses:</strong> ₹{expenses}</p>
    <p><strong>Net Balance:</strong> ₹{balance}</p>
  </div>
);

export default SummaryCard;
