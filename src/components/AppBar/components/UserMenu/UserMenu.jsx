import { useSelector } from "react-redux";

import { selectUser } from "../../../../redux/auth/selectors.js";

export const UserMenu = () => {
    const { name, email } = useSelector(selectUser);

    return (
        <div>
            <h2>{`Welcome, ${name || email}`}</h2>
            <button type="button">Logout</button>
        </div>
    )
};