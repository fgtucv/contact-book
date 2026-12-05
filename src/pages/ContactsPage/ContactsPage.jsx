import { Container } from "../../components/Container/Container.jsx";
import { ContactForm } from "./components/ContactForm/ContactForm.jsx";
import { ContactSearch } from "./components/ContactSearch/ContactSearch.jsx";
import { ContactList } from "./components/ContactList/ContactList.jsx";

export function ContactsPage() {
    return (
        <Container className="space-y-5 py-7">
            <h1 className="text-3xl font-semibold">Contacts</h1>
            <ContactForm />
            <ContactSearch />
            <ContactList />
        </Container>
    );
}
