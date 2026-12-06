import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { getContactsOperation } from "../../../../redux/contacts/operations.js";
import {
    selectContactsIds,
    selectContactsStatus,
    selectFilteredContactsIds,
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
    const filteredContactsIds = useSelector(selectFilteredContactsIds);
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

    if (contactsIds.length > 0 && filteredContactsIds.length === 0) {
        return <p role="status">No matching contacts.</p>;
    }

    return (
        <ul className="space-y-3">
            {
                filteredContactsIds.map((contactId) => {
                    return <ContactListItem key={contactId} id={contactId} token={token} />
                })
            }
        </ul>
    );
}
