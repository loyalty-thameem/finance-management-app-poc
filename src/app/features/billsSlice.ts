import { createSlice } from "@reduxjs/toolkit";

export interface BillEntry {
  id: string;
  name: string;
  dueDate: string;
  amount: number;
  recipient: string;
  frequency: string;
  status: "Paid" | "Pending" | "Overdue";
  reminder: string;
}

interface BillsState {
  entries: BillEntry[];
}

const initialState: BillsState = {
  entries: [],
};

const billsSlice = createSlice({
  name: "bills",
  initialState,
  reducers: {
    addBill(state, action) {
      state.entries.push(action.payload);
    },
    updateBill(state, action) {
      const index = state.entries.findIndex(b => b.id === action.payload.id);
      if (index !== -1) state.entries[index] = action.payload;
    },
    deleteBill(state, action) {
      state.entries = state.entries.filter(b => b.id !== action.payload);
    },
    markAsPaid(state, action) {
      const bill = state.entries.find(b => b.id === action.payload);
      if (bill) bill.status = "Paid";
    },
  },
});

export const { addBill, updateBill, deleteBill, markAsPaid } = billsSlice.actions;
export default billsSlice.reducer;
