import { useState } from "react";

import { FormField } from "../../../../components/FormField/FormField.jsx";

export function ContactSearch() {
    const [query, setQuery] = useState("");

    return (
        <div className="max-w-[33rem]">
            <FormField
                label="Find contacts"
                id="contact-search"
                type="search"
                placeholder="Search by name or phone number"
                value={query}
                setValue={setQuery}
            />
        </div>
    );
}
