import { ContactListItem } from "../ContactListItem/ContactListItem.jsx";

export function ContactList() {
    return (
        <ul className="space-y-3">
            <ContactListItem name="Alex Morgan" number="555-0101" />
        </ul>
    );
}
