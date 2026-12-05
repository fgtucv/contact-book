import { createSlice } from "@reduxjs/toolkit"

const initialState = { filter: "", };

const filtersSlice = createSlice({
    name: "filters",
    initialState,
});

export const filtersReducer = filtersSlice.reducer;