import { createAsyncThunk } from "@reduxjs/toolkit";

import {
    getContactsService,
    postContactsService,
    deleteContactsService,
    patchContactsService
} from "../../services/contactsServices.js";

export const getContactsOperation = createAsyncThunk(
    "contacts/getContactsOperation",
    (token) => getContactsService(token),
    { condition: (token, { getState }) => Boolean(token) && getState().contacts.status !== "loading" }
);

export const postContactOperation = createAsyncThunk(
    "contacts/postContactOperation",
    ({ token, newContact }) => postContactsService(token, newContact)
);

export const deleteContactsOperation = createAsyncThunk(
    "contacts/deleteContactsOperation",
    ({token, contactId}) => deleteContactsService(token, contactId)
);

export const patchContactOperation = createAsyncThunk(
    "contacts/patchContactOperation",
    ({ token, contactId, changedParm }) => patchContactsService(token, contactId, changedParm)
)