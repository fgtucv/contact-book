import { createSelector } from "@reduxjs/toolkit";

import { selectFilter } from "../filters/selectors.js";

export const selectContactsIds = state => state.contacts.contactsIds;
export const selectContacts = state => state.contacts.contacts;
export const selectContactsStatus = state => state.contacts.status;
export const selectAddContactStatus = state => state.contacts.addStatus;
export const selectContactsError = state => state.contacts.error;

export const selectContact = (state, contatcId) => state.contacts.contacts[contatcId];

export const selectFilteredContactsIds = createSelector(
    [selectContactsIds, selectContacts, selectFilter],
    (contactsIds, contacts, filter) => {
        const query = filter.trim().toLowerCase();
        if (!query) return contactsIds;

        const phoneQuery = /^[\d\s()+.-]+$/.test(query) ? query.replace(/\D/g, "") : "";

        return contactsIds.filter(id => {
            const { name, number } = contacts[id];
            return name.toLowerCase().includes(query)
                || number.includes(query)
                || (phoneQuery && number.replace(/\D/g, "").includes(phoneQuery));
        });
    }
);
