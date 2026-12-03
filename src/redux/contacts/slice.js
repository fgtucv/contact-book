import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    contacts: [],
    status: "idle",
    error: null,
}

const contactsSlice = createSlice({
    name: "contacts",
    initialState,
});

export const contactsReducer = contactsSlice.reducer;