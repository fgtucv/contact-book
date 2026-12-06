export const selectContactsIds = state => state.contacts.contactsIds;
export const selectContacts = state => state.contacts.contacts;
export const selectContactsStatus = state => state.contacts.status;
export const selectAddContactStatus = state => state.contacts.addStatus;
export const selectContactsError = state => state.contacts.error;

export const selectContact = (state, contatcId) => state.contacts.contacts[contatcId];