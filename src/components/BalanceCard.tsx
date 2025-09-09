import React from "react";

type BalanceCardProps = {
  amount: number;
};

const BalanceCard = ({ amount }: BalanceCardProps) => {
  return (
    <div className="card balance-card">
      <h3>Net Worth</h3>
      <p>₹{amount.toLocaleString()}</p>
    </div>
  );
};

export default BalanceCard;
