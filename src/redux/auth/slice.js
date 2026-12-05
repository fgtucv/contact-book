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

            .addCase(getCurrentUserOperation.fulfilled, (state, { payload }) => {
                state.user = payload
                state.isRefreshing = true
                state.error = null
                state.status = 'idle'
            })
            .addCase(getCurrentUserOperation.rejected, (state, action) => {
                state.error = action.error.message
                state.status = 'failed'
            })
    },
});

export const authReducer = authSlice.reducer;