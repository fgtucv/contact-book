import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    registerService,
    loginService
} from "../../services/userServices.js";

export const registerOpreration = createAsyncThunk("auth/registerOpreration", (newUser) => {
    return registerService(newUser)
});

export const loginOpreration = createAsyncThunk("auth/loginOpreration", (userData) => {
    return loginService(userData)
});