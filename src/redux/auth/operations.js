import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    registerService,
    loginService,
    logoutService,
    getCurrentUserService,
} from "../../services/userServices.js";

export const registerOpreration = createAsyncThunk("auth/registerOpreration", (newUser) => {
    return registerService(newUser)
});

export const loginOpreration = createAsyncThunk("auth/loginOpreration", (userData) => {
    return loginService(userData)
});

export const logoutOperation = createAsyncThunk("auth/logoutOperation", (token) => {
    return logoutService(token);
});

export const getCurrentUserOperation = createAsyncThunk("auth/getCurrentUserOperation", (token) => {
    return getCurrentUserService(token);
})