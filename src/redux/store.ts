import { configureStore } from "@reduxjs/toolkit";

import userSlice from "./slices/userSlice";
import modalsSlice from "./slices/modalsSlice";
import cartSlice from "./slices/cartSlice";
import filterSlice from "./slices/filterSlice";

const store = configureStore({
  reducer: {
    user: userSlice,
    modals: modalsSlice,
    cart: cartSlice,
    filter: filterSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export default store;
