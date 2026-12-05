import { useSelector, useDispatch } from "react-redux";

import { logoutOperation } from "../../../../redux/auth/operations.js";
import { selectUser, selectToken } from "../../../../redux/auth/selectors.js";

export const UserMenu = () => {
    const dispatch = useDispatch();

    const token = useSelector(selectToken);
    const { name, email } = useSelector(selectUser);

    return (
        <div>
            <h2>{`Welcome, ${name || email}`}</h2>
            <button
                onClick={() => dispatch(logoutOperation(token))}
                type="button"
            >
                Logout
            </button>
        </div>
    )
};