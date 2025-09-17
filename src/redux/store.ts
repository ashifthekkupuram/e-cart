import { configureStore } from "@reduxjs/toolkit";

import userSlice from "./slices/userSlice";
import modalsSlice from "./slices/modalsSlice";

const store = configureStore({
  reducer: {
    user: userSlice,
    modals: modalsSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export default store;
