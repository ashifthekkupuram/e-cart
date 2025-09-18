import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Cart } from "../../types/cart.type";

const initialState: Cart = {
  cart: [],
  totalPrice: 0,
};

const cartSlice = createSlice({
  initialState,
  name: "cart",
  reducers: {
    setCart: (state, action: PayloadAction<Cart>) => {
      state.cart = action.payload.cart;
      state.totalPrice = action.payload.totalPrice;
    },
    removeCart: (state) => {
      state.cart = [];
      state.totalPrice = 0;
    },
  },
});

export const { setCart, removeCart } = cartSlice.actions;

export default cartSlice.reducer;
