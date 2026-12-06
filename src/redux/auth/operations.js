import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    registerService,
    loginService,
    logoutService,
    getCurrentUserService,
} from "../../services/userServices.js";

export const registerOpreration = createAsyncThunk(
    "auth/registerOpreration",
    (newUser) => registerService(newUser)
);

export const loginOpreration = createAsyncThunk(
    "auth/loginOpreration",
    (userData) => loginService(userData)
);

export const logoutOperation = createAsyncThunk(
    "auth/logoutOperation",
    (token) => logoutService(token)
);

export const getCurrentUserOperation = createAsyncThunk(
    "auth/getCurrentUserOperation",
    (token) => getCurrentUserService(token)
)