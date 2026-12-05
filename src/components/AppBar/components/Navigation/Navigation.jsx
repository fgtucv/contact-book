import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { selectIsLoggedIn } from "../../../../redux/auth/selectors.js";
import { AuthNav } from "../AuthNav/AuthNav.jsx";
import { UserMenu } from "../UserMenu/UserMenu.jsx";

const linkStyle = "rounded-sm font-bold text-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-xl";

export const Navigation = () => {
    const isLoggedIn = useSelector(selectIsLoggedIn);

    return (
        <>
            <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-6 sm:gap-9">
                <Link className={linkStyle} to="/">Home</Link>
                {isLoggedIn && <Link className={linkStyle} to="/contacts">Contacts</Link>}
            </nav>
            {isLoggedIn ? <UserMenu /> : <AuthNav linkStyle={linkStyle} />}
        </>
    );
};
