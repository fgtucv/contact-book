import { useSelector, useDispatch } from "react-redux";

import { logoutOperation } from "../../../../redux/auth/operations.js";
import { selectUser, selectToken, selectStatus } from "../../../../redux/auth/selectors.js";

export const UserMenu = () => {
    const dispatch = useDispatch();
    const token = useSelector(selectToken);
    const isLoggingOut = useSelector(selectStatus) === "loggingOut";
    const { name, email } = useSelector(selectUser);

    return (
        <div className="flex min-w-0 flex-wrap items-center gap-3 sm:gap-5">
            <p className="min-w-0 font-bold wrap-anywhere sm:text-xl">Welcome, {name || email}</p>
            <button
                className="button button-neutral py-1"
                onClick={() => dispatch(logoutOperation(token))}
                disabled={isLoggingOut}
                type="button"
            >
                {isLoggingOut ? "Logging out…" : "Logout"}
            </button>
        </div>
    );
};
