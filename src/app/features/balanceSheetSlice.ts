import { createSlice,  } from "@reduxjs/toolkit";

interface Entry {
  id: string;
  date: string;
  type: "income" | "expense";
  category?: string;
  source?: string;
  amount: number;
}

interface BalanceSheetState {
  entries: Entry[];
}

const initialState: BalanceSheetState = {
  entries: [],
};

const balanceSheetSlice = createSlice({
  name: "balanceSheet",
  initialState,
  reducers: {
    addEntry(state, action) {
      state.entries.push(action.payload);
    },
    deleteEntry(state, action) {
      state.entries = state.entries.filter(e => e.id !== action.payload);
    },
  },
});

export const { addEntry, deleteEntry } = balanceSheetSlice.actions;
export default balanceSheetSlice.reducer;
