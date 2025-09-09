import { createSlice } from "@reduxjs/toolkit";

export interface ExpenseEntry {
  id: string;
  date: string;
  category: string;
  subCategory?: string;
  description?: string;
  amount: number;
  paymentMethod: string;
  receiptUrl?: string|null;
}

interface ExpenseState {
  entries: ExpenseEntry[];
}

const initialState: ExpenseState = {
  entries: [],
};

const expenseSlice = createSlice({
  name: "expense",
  initialState,
  reducers: {
    addExpense(state, action) {
      state.entries.push(action.payload);
    },
    updateExpense(state, action) {
      const index = state.entries.findIndex(e => e.id === action.payload.id);
      if (index !== -1) state.entries[index] = action.payload;
    },
    deleteExpense(state, action) {
      state.entries = state.entries.filter(e => e.id !== action.payload);
    },
  },
});

export const { addExpense, updateExpense, deleteExpense } = expenseSlice.actions;
export default expenseSlice.reducer;
