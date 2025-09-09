import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import profileReducer from "../features/profileSlice";
import incomeReducer from "../features/incomeSlice";
import expenseReducer from "../features/expenseSlice";
import balanceSheetReducer from "../features/balanceSheetSlice";
import billsReducer from "../features/billsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    income:incomeReducer,
    expense:expenseReducer,
    balanceSheet:balanceSheetReducer,
    bills:billsReducer,
  },
});
 
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
