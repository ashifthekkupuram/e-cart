import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { User } from "../../types/user.type";

const initialState: User = {
  uid: "",
  email: "",
  username: "",
  fullName: "",
  addresses: [],
  admin: false,
  createdAt: null,
};

const userSlice = createSlice({
  name: "user",
  initialState: initialState,
  reducers: {
    setAuth: (state, action: PayloadAction<User>) => {
      state.uid = action.payload.uid;
      state.email = action.payload.email;
      state.username = action.payload.username;
      state.fullName = action.payload.fullName;
      state.addresses = action.payload.addresses;
      state.admin = action.payload.admin;
      state.createdAt = action.payload.createdAt;
    },

    logout: (state) => {
      state.uid = "";
      state.email = "";
      state.username = "";
      state.fullName = "";
      state.addresses = [];
      state.admin = false;
      state.createdAt = null;
    },
  },
});

export const { setAuth, logout } = userSlice.actions;

export default userSlice.reducer;
