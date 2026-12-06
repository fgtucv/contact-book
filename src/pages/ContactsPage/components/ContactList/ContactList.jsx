import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { getContactsOperation } from "../../../../redux/contacts/operations.js";
import {
    selectContactsIds,
    selectContactsStatus,
} from "../../../../redux/contacts/selectors.js";
import { selectToken } from "../../../../redux/auth/selectors.js";

import { ContactListItem } from "../ContactListItem/ContactListItem.jsx";

export function ContactList() {
    const dispatch = useDispatch();

    const token = useSelector(selectToken);

    useEffect(() => {
        dispatch(getContactsOperation(token));
    }, [dispatch, token]);

    const contactsIds = useSelector(selectContactsIds);
    const status = useSelector(selectContactsStatus);

    if (status === "loading" && contactsIds.length === 0) {
        return <p role="status">Loading contacts…</p>;
    }

    if (status === "failed" && contactsIds.length === 0) {
        return (
            <button type="button" className="button button-neutral" onClick={() => dispatch(getContactsOperation(token))}>
                Retry loading contacts
            </button>
        );
    }

    if (status === "succeeded" && contactsIds.length === 0) {
        return <p role="status">No contacts yet.</p>;
    }

    return (
        <ul className="space-y-3">
            {
                contactsIds.map((contactId) => {
                    return <ContactListItem key={contactId} id={contactId} token={token} />
                })
            }
        </ul>
    );
}
