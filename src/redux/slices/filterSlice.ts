import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearch: (state, action) => {
        state.search = action.payload.search
    }
  },
});

export const { setSearch } = filterSlice.actions

export default filterSlice.reducer
