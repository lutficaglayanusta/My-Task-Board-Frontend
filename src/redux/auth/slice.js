import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: {
      name: null,
      password: null,
    },
    isLoggedIn: false,
    isRefreshing: false,
    },
    extraReducers: (builder) => {
      builder.addCase()
  }
});

const authReducer = authSlice.reducer;

export default authReducer;
