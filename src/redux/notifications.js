import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast";

import {
    getCurrentUserOperation,
    loginOpreration,
    logoutOperation,
    registerOpreration,
} from "./auth/operations.js";
import {
    deleteContactsOperation,
    getContactsOperation,
    patchContactOperation,
    postContactOperation,
} from "./contacts/operations.js";

export const notifications = createListenerMiddleware();

const operations = [
    [registerOpreration, "Registering…", "Account created.", "Could not register."],
    [loginOpreration, "Logging in…", "Logged in.", "Could not log in."],
    [logoutOperation, "Logging out…", "Logged out.", "Could not log out."],
    [getCurrentUserOperation, "Checking session…", null, "Could not verify your session."],
    [getContactsOperation, "Loading contacts…", null, "Could not load contacts."],
    [postContactOperation, "Adding contact…", "Contact added.", "Could not add contact."],
    [patchContactOperation, "Saving contact…", "Contact updated.", "Could not update contact."],
    [deleteContactsOperation, "Deleting contact…", "Contact deleted.", "Could not delete contact."],
];

for (const [operation, loading, success, failure] of operations) {
    notifications.startListening({
        matcher: isAnyOf(operation.pending, operation.fulfilled, operation.rejected),
        effect: (action) => {
            const id = action.meta.requestId;

            if (operation.pending.match(action)) {
                toast.loading(loading, { id });
            } else if (action.meta.aborted || action.meta.condition) {
                toast.dismiss(id);
            } else if (operation.rejected.match(action)) {
                const details = action.error.message;
                toast.error(details ? `${failure} ${details}` : failure, { id });
            } else if (success) {
                toast.success(success, { id });
            } else {
                toast.dismiss(id);
            }
        },
    });
}
