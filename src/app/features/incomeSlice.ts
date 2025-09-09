import { createSlice,  } from "@reduxjs/toolkit";

export interface IncomeEntry {
  id: string;
  date: string;
  source: string;
  description?: string;
  amount: number;
  frequency: string;
}

interface IncomeState {
  entries: IncomeEntry[];
}

const initialState: IncomeState = {
  entries: [],
};

const incomeSlice = createSlice({
  name: "income",
  initialState,
  reducers: {
    addIncome(state, action) {
      state.entries.push(action.payload);
    },
    updateIncome(state, action) {
      const index = state.entries.findIndex(e => e.id === action.payload.id);
      if (index !== -1) state.entries[index] = action.payload;
    },
    deleteIncome(state, action) {
      state.entries = state.entries.filter(e => e.id !== action.payload);
    },
  },
});

export const { addIncome, updateIncome, deleteIncome } = incomeSlice.actions;
export default incomeSlice.reducer;
