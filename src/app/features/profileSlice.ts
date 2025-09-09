import { createSlice } from "@reduxjs/toolkit";
import defaultImage from "../../assets/default-profile.png"
interface ProfileState {
  username: string;
  email: string;
  currency: string;
  notifications: boolean;
  profilePicture?: string;
}

const initialState: ProfileState = {
  username: "Thameem Ansari",
  email: "thameem@gmail.com",
  currency: "INR",
  notifications: true,
  profilePicture: defaultImage,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    updateProfile(state, action) {
      return { ...state, ...action.payload };
    },
    resetProfile() {
      return initialState;
    },
  },
});

export const { updateProfile, resetProfile } = profileSlice.actions;
export default profileSlice.reducer;
