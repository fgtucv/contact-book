import { createSlice } from "@reduxjs/toolkit"

import {
    deleteContactsOperation,
    getContactsOperation,
    postContactOperation,
    patchContactOperation,
} from "./operations";

const initialState = {
    contactsIds: [], // "id"
    contacts: {},
    // idle | deleting | editing | failed | succeeded
    // { id: "id", name: "name", number: "number", status: "idle" }
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    addStatus: "idle",
    error: null,
}

const contactsSlice = createSlice({
    name: "contacts",
    initialState,
    extraReducers: (builder) => {
        builder
            .addCase(getContactsOperation.pending, (state) => {
                state.error = null
                state.status = "loading"
            })
            .addCase(getContactsOperation.fulfilled, (state, { payload }) => {
                state.contacts = {}
                state.contactsIds = payload.map((c) => c.id)
                payload.forEach(contact => {
                    state.contacts[contact.id] = { ...contact, status: 'idle' }
                })
                state.status = 'succeeded'
            })
            .addCase(getContactsOperation.rejected, (state, { error }) => {
                state.error = error.message
                state.status = 'failed'
            })

            .addCase(postContactOperation.pending, (state) => {
                state.addStatus = 'adding'
                state.error = null
            })
            .addCase(postContactOperation.fulfilled, (state, { payload }) => {
                state.contactsIds = [...state.contactsIds, payload.id]
                state.contacts[payload.id] = { ...payload, status: 'idle' }
                state.addStatus = 'succeeded'
            })
            .addCase(postContactOperation.rejected, (state, { error }) => {
                state.error = error.message
                state.addStatus = 'failed'
            })

            .addCase(deleteContactsOperation.pending, (state, action) => {
                const { contactId } = action.meta.arg;

                const contact = state.contacts[contactId];
                if (contact) contact.status = 'deleting'
                state.error = null
            })
            .addCase(deleteContactsOperation.fulfilled, (state, { payload }) => {
                state.contactsIds = state.contactsIds.filter(id => id !== payload)
                delete state.contacts[payload]
            })
            .addCase(deleteContactsOperation.rejected, (state, { meta, error }) => {
                const contact = state.contacts[meta.arg.contactId];
                if (contact) contact.status = 'idle'
                state.error = error.message
            })

            .addCase(patchContactOperation.pending, (state, { meta }) => {
                const contact = state.contacts[meta.arg.contactId];
                if (contact) contact.status = 'editing'
                state.error = null
            })
            .addCase(patchContactOperation.fulfilled, (state, { payload, meta }) => {
                const contact = state.contacts[meta.arg.contactId];
                if (contact) Object.assign(contact, meta.arg.changedParm, payload, { status: 'idle' })
            })
            .addCase(patchContactOperation.rejected, (state, { meta, error }) => {
                const contact = state.contacts[meta.arg.contactId];
                if (contact) contact.status = 'idle'
                state.error = error.message
            })
    }
});

export const contactsReducer = contactsSlice.reducer;
