import { createSlice } from "@reduxjs/toolkit";

import {
    registerOpreration,
    loginOpreration
} from "./operations.js";

const initialState = {
    user: {
        name: null,
        email: null,
    },
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    token: null,
    isLoggedIn: false,
    isRefreshing: false,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(registerOpreration.pending, (state) => { state.status = "loading" })
            .addCase(registerOpreration.fulfilled, (state, { payload }) => {
                state.user = payload.user
                state.status = 'succeeded'
                state.token = payload.token
                state.isLoggedIn = true
            })
            .addCase(registerOpreration.rejected, (state, action) => {
                state.error = action.error.message
                state.status = 'failed'
            })

            .addCase(loginOpreration.pending, (state) => { state.status = "loading" })
            .addCase(loginOpreration.fulfilled, (state, { payload }) => {
                state.user = payload.user
                state.status = 'succeeded'
                state.token = payload.token
                state.isLoggedIn = true
            })
            .addCase(loginOpreration.rejected, (state, action) => {
                state.error = action.error.message
                state.status = 'failed'
            })
    },
});

export const authReducer = authSlice.reducer;