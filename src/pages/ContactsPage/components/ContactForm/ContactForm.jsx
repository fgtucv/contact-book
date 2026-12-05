import { useState } from "react";

import { FormField } from "../../../../components/FormField/FormField.jsx";

export function ContactForm() {
    const [name, setName] = useState("");
    const [number, setNumber] = useState("");

    return (
        <form className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0 flex-1">
                <FormField
                    label="Name"
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    setValue={setName}
                />
            </div>
            <div className="min-w-0 flex-1">
                <FormField
                    label="Phone number"
                    id="contact-number"
                    name="number"
                    type="tel"
                    value={number}
                    setValue={setNumber}
                />
            </div>
            <button className="button button-primary self-start sm:self-auto" type="button">
                Add contact
            </button>
        </form>
    );
}
