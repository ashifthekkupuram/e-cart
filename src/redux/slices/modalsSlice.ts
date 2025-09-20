import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addressesModal: false,
  updateProfileModal: false,
  changePasswordModal: false,
  makeOrderModal: false,
  ordersModal: false,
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
    openChangePasswordModal: (state) => {
      state.changePasswordModal = true;
    },
    closeChangePasswordModal: (state) => {
      state.changePasswordModal = false;
    },
    openMakeOrderModal: (state) => {
      state.makeOrderModal = true;
    },
    closeMakeOrderModal: (state) => {
      state.makeOrderModal = false;
    },
    openOrdersModal: (state) => {
      state.ordersModal = true;
    },
    closeOrdersModal: (state) => {
      state.ordersModal = false;
    },
  },
});

export const {
  openAddressesModal,
  closeAddressesModal,
  openUpdateProfileModal,
  closeUpdateProfileModal,
  openChangePasswordModal,
  closeChangePasswordModal,
  openMakeOrderModal,
  closeMakeOrderModal,
  openOrdersModal,
  closeOrdersModal,
} = modalsSlice.actions;

export default modalsSlice.reducer;
