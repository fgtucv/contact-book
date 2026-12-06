import { useSelector, useDispatch } from "react-redux";

import { FormField } from "../../../../components/FormField/FormField.jsx";
import { selectFilter } from "../../../../redux/filters/selectors.js";
import { setFilter } from "../../../../redux/filters/slice.js";

export function ContactSearch() {
    const dispatch = useDispatch();
    const filter = useSelector(selectFilter);

    return (
        <div className="max-w-[33rem]">
            <FormField
                label="Find contacts"
                id="contact-search"
                type="search"
                placeholder="Search by name or phone number"
                value={filter}
                setValue={(value) => dispatch(setFilter(value))}
            />
        </div>
    );
}
