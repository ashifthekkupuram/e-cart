import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addressesModal: false,
  updateProfileModal: false,
  changePasswordModal: false,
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
  },
});

export const {
  openAddressesModal,
  closeAddressesModal,
  openUpdateProfileModal,
  closeUpdateProfileModal,
  openChangePasswordModal,
  closeChangePasswordModal,
} = modalsSlice.actions;

export default modalsSlice.reducer;
