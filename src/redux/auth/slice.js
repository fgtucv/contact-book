import { createSlice } from "@reduxjs/toolkit";

import {
    registerOpreration,
    loginOpreration,
    logoutOperation,
    getCurrentUserOperation
} from "./operations.js";

const initialState = {
    user: { // Pavlik pavluk.ravlik32@gmail.com PavlikSigma67
        name: null,
        email: null,
    },
    status: 'idle', // 'idle' | 'loading' | 'loggingOut' | 'succeeded' | 'failed'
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

            .addCase(logoutOperation.pending, (state) => {
                state.status = "loggingOut"
            })
            .addCase(logoutOperation.fulfilled, (state) => {
                state.token = null
                state.isLoggedIn = false
                state.isRefreshing = false
                state.user = { name: null, email: null }
                state.status = 'idle'
                state.error = null
            })
            .addCase(logoutOperation.rejected, (state, acion) => {
                state.status = 'failed'
                state.error = acion.error.message
            })

            .addCase(getCurrentUserOperation.fulfilled, (state, { payload, meta }) => {
                if (state.token !== meta.arg) return;
                state.user = payload
                state.isRefreshing = true
            })
            .addCase(getCurrentUserOperation.rejected, (state, action) => {
                if (state.token !== action.meta.arg) return;
                state.error = action.error.message
            })
    },
});

export const authReducer = authSlice.reducer;
