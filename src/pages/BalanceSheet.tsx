import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import dayjs from "dayjs";
import "../styles/monthly-balance-sheet.scss";
import type { RootState } from "../app/store";
import CustomMonthPicker from "../common/CustomMonthPicker";
import SummaryCard from "../common/SummaryCard";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const BalanceSheet = () => {
  const incomeEntries = useSelector((state: RootState) => state.income.entries);
  const expenseEntries = useSelector(
    (state: RootState) => state.expense.entries
  );
  const [selectedMonth, setSelectedMonth] = useState(dayjs().format("YYYY-MM"));

  const allEntries = useMemo(() => {
    const incomeMapped = incomeEntries.map((e) => ({
      id: e.id,
      date: e.date,
      type: "income" as const,
      source: e.source,
      amount: e.amount,
    }));

    const expenseMapped = expenseEntries.map((e) => ({
      id: e.id,
      date: e.date,
      type: "expense" as const,
      category: e.category,
      amount: e.amount,
    }));

    return [...incomeMapped, ...expenseMapped];
  }, [incomeEntries, expenseEntries]);

  const filtered = useMemo(() => {
    return allEntries.filter(
      (e) => dayjs(e.date).format("YYYY-MM") === selectedMonth
    );
  }, [allEntries, selectedMonth]);

  const income = filtered.filter((e) => e.type === "income");
  const expenses = filtered.filter((e) => e.type === "expense");

  const totalIncome = income.reduce((sum, e) => sum + Number(e.amount), 0);
  // const totalIncome = income.reduce((sum, e) => sum + e.amount, 0);

  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const netBalance = totalIncome - totalExpenses;
  console.log("income", income);
  console.log("totalIncome", totalIncome);
  const expenseByCategory = expenses.reduce((acc, e) => {
    const key = e.category || "Other";
    acc[key] = (acc[key] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  const incomeBySource = income.reduce((acc, e) => {
    const key = e.source || "Other";
    acc[key] = (acc[key] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  const monthlyTrends = useMemo(() => {
    const grouped: Record<string, { income: number; expense: number }> = {};
    allEntries.forEach((e) => {
      const month = dayjs(e.date).format("YYYY-MM");
      if (!grouped[month]) grouped[month] = { income: 0, expense: 0 };
      grouped[month][e.type] += Number(e.amount);
    });
    return grouped;
  }, [allEntries]);

  const trendLabels = Object.keys(monthlyTrends).sort((a, b) =>
    dayjs(a).isAfter(dayjs(b)) ? 1 : -1
  );
  const trendIncome = trendLabels.map((m) => monthlyTrends[m].income);
  const trendExpenses = trendLabels.map((m) => monthlyTrends[m].expense);

  return (
    <div className="monthly-balance-sheet">
      <h2>Monthly Balance Sheet</h2>

      <CustomMonthPicker
        label="Filter by Month:"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
      />

      <SummaryCard
        income={totalIncome}
        expenses={totalExpenses}
        balance={netBalance}
      />

      <div className="charts">
        <div className="chart small-chart">
          <h4>Expense Breakdown</h4>
          <Pie
            data={{
              labels: Object.keys(expenseByCategory),
              datasets: [
                {
                  data: Object.values(expenseByCategory),
                  backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56",
                    "#4bc0c0",
                    "#9966ff",
                  ],
                },
              ],
            }}
          />
        </div>

        <div className="chart">
          <h4>Income Sources</h4>
          <Bar
            data={{
              labels: Object.keys(incomeBySource),
              datasets: [
                {
                  label: "Income",
                  data: Object.values(incomeBySource),
                  backgroundColor: "#4caf50",
                },
              ],
            }}
          />
        </div>

        <div className="chart">
          <h4>Income vs Expenses Over Time</h4>
          <Bar
            data={{
              labels: trendLabels,
              datasets: [
                {
                  label: "Income",
                  data: trendIncome,
                  backgroundColor: "#4caf50",
                },
                {
                  label: "Expenses",
                  data: trendExpenses,
                  backgroundColor: "#f44336",
                },
              ],
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default BalanceSheet;
