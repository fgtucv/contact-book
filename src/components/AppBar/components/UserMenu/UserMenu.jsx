import { useSelector, useDispatch } from "react-redux";

import { logoutOperation } from "../../../../redux/auth/operations.js";
import { selectUser, selectToken } from "../../../../redux/auth/selectors.js";

export const UserMenu = () => {
    const dispatch = useDispatch();
    const token = useSelector(selectToken);
    const { name, email } = useSelector(selectUser);

    return (
        <div className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-5">
            <p className="min-w-0 font-bold wrap-anywhere sm:text-xl">Welcome, {name || email}</p>
            <button
                className="button button-neutral py-1"
                onClick={() => dispatch(logoutOperation(token))}
                type="button"
            >
                Logout
            </button>
        </div>
    );
};
