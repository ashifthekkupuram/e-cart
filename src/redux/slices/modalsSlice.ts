import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addressesModal: false,
  updateProfileModal: false,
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
    openUpdateProfileModal: (state) => {
      state.updateProfileModal = true;
    },
    closeUpdateProfileModal: (state) => {
      state.updateProfileModal = false;
    },
  },
});

export const {
  openAddressesModal,
  closeAddressesModal,
  openUpdateProfileModal,
  closeUpdateProfileModal,
} = modalsSlice.actions;

export default modalsSlice.reducer;
