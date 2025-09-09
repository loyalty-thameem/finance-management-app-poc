import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import BalanceCard from "../components/BalanceCard";
import MonthlySummary from "../components/MonthlySummary";
import UpcomingBills from "../components/UpcomingBills";
import QuickActions from "../components/QuickActions";
import GoalTracker from "../components/GoalTracker";
import "../styles/dashboard.scss";
import type { RootState } from "../app/store";
import { mockDashboardData } from "../mock/mockDashboardData";

const Dashboard = () => {
  const incomeEntries = useSelector((state: RootState) => state.income.entries);
  const expenseEntries = useSelector(
    (state: RootState) => state.expense.entries
  );
  const rawBills = useSelector((state: RootState) => state.bills.entries);
  console.log("rawBills", rawBills);
  console.log("incomeEntries", incomeEntries);
  const currentMonth = dayjs().format("YYYY-MM");

  const totalIncome = useMemo(
    () => incomeEntries.reduce((sum, e) => sum + Number(e.amount), 0),
    [incomeEntries]
  );

  const totalExpenses = useMemo(
    () => expenseEntries.reduce((sum, e) => sum + Number(e.amount), 0),
    [expenseEntries]
  );

  const monthlyIncome = useMemo(
    () =>
      incomeEntries
        .filter((e) => dayjs(e.date).format("YYYY-MM") === currentMonth)
        .reduce((sum, e) => sum + Number(e.amount), 0),
    [incomeEntries, currentMonth]
  );

  const monthlyExpenses = useMemo(
    () =>
      expenseEntries
        .filter((e) => dayjs(e.date).format("YYYY-MM") === currentMonth)
        .reduce((sum, e) => sum + Number(e.amount), 0),
    [expenseEntries, currentMonth]
  );

  const netWorth = totalIncome - totalExpenses;

  const emiBills = useMemo(() => {
    return rawBills
      .filter((bill) => bill.status === "Pending" || bill.status === "Overdue")
      .map((bill) => {
        const dueInDays = dayjs(bill.dueDate).diff(dayjs(), "day");
        return {
          name: bill.name,
          amount: Number(bill.amount),
          dueInDays,
        };
      })
      .sort((a, b) => a.dueInDays - b.dueInDays);
  }, [rawBills]);

  const creditCardEMIs = useMemo(() => {
    return expenseEntries
      .filter(
        (e) =>
          e.paymentMethod === "Credit Card" &&
          dayjs(e.date).format("YYYY-MM") === currentMonth
      )
      .map((e) => ({
        name: e.category || "Credit Card Expense",
        amount: Number(e.amount),
        dueInDays: dayjs().diff(dayjs(e.date), "day"), 
      }));
  }, [expenseEntries, currentMonth]);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Welcome, Thameem</h2>

      <div className="dashboard-section">
        <BalanceCard amount={netWorth} />
      </div>

      <div className="dashboard-section">
        <MonthlySummary income={monthlyIncome} expenses={monthlyExpenses} />
      </div>

      <div className="dashboard-section">
        <h3>EMI Bills</h3>
        <UpcomingBills bills={emiBills} />
      </div>

      <div className="dashboard-section">
        <h3>Credit Card EMIs</h3>
        <UpcomingBills bills={creditCardEMIs} />
      </div>

      <div className="dashboard-section">
        <QuickActions actions={mockDashboardData.quickActions} />
      </div>
      <div className="dashboard-section">
        <div className="dashboard-section">
          <GoalTracker
            goal={{
              label: "Income Monthly Target",
              saved: monthlyIncome,
              target: 30000,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
