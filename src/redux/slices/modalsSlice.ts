import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addressesModal: false,
};

const modalsSlice = createSlice({
  initialState,
  name: "modals",
  reducers: {
    openAddressesModal: (state) => {
      state.addressesModal = true;
    },
    closeAddressesModal: (state) => {
      state.addressesModal = false;
    },
  },
});

export const { openAddressesModal, closeAddressesModal } = modalsSlice.actions;

export default modalsSlice.reducer;
