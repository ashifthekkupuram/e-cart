import { createSlice } from "@reduxjs/toolkit";

import { type Timestamp } from "firebase/firestore";

type UserType = {
  uid: string;
  email: string;
  username: string;
  fullName: string;
  admin: boolean;
  createdAt: Timestamp | null;
};

const initialState: UserType = {
  uid: "",
  email: "",
  username: "",
  fullName: "",
  admin: false,
  createdAt: null,
};

const userSlice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: {
    setAuth: (state, action) => {
      state.uid = action.payload.uid;
      state.email = action.payload.email;
      state.username = action.payload.username;
      state.fullName = action.payload.fullName;
      state.admin = action.payload.admin;
      state.createdAt = action.payload.createdAt;
    },

    logout: (state) => {
      state.uid = "";
      state.email = "";
      state.username = "";
      state.fullName = "";
      state.admin = false;
      state.createdAt = null;
    },
  },
});

export const { setAuth, logout } = userSlice.actions;

export default userSlice.reducer;
