import { useState } from "react";
import { toast } from "react-hot-toast";

import { useDispatch, useSelector } from "react-redux";

import { postContactOperation } from "../../../../redux/contacts/operations.js";
import { selectAddContactStatus, selectContactsStatus } from "../../../../redux/contacts/selectors.js";
import { selectToken } from "../../../../redux/auth/selectors.js";

import { FormField } from "../../../../components/FormField/FormField.jsx";

export function ContactForm() {
    const dispatch = useDispatch();

    const token = useSelector(selectToken);
    const isAdding = useSelector(selectAddContactStatus) === "adding";
    const isLoading = useSelector(selectContactsStatus) === "loading";

    const [name, setName] = useState("");
    const [number, setNumber] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isAdding || isLoading) return;

        if (!name.trim() || !number.trim()) {
            toast.error("Enter a name and phone number.");
            return;
        }

        if (!token) {
            toast.error("Log in to add a contact.");
            return;
        }

        const result = await dispatch(postContactOperation({
            token,
            newContact: { name: name.trim(), number: number.trim() },
        }));

        if (postContactOperation.fulfilled.match(result)) {
            setName("");
            setNumber("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <FormField
                label="Name"
                id="contact-name"
                name="name"
                type="text"
                value={name}
                setValue={setName}
                disabled={isAdding}
            />
            <FormField
                label="Phone number"
                id="contact-number"
                name="number"
                type="tel"
                value={number}
                setValue={setNumber}
                disabled={isAdding}
            />
            <button
                className="button button-primary self-start sm:self-auto"
                disabled={isAdding || isLoading}
                type="submit"
            >
                { isAdding ? "Adding..." : "Add contact" }
            </button>
        </form>
    );
}
