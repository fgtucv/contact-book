import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { selectIsLoggedIn } from "../../../../redux/auth/selectors.js";

import { AuthNav } from "../AuthNav/AuthNav.jsx";
import { UserMenu } from "../UserMenu/UserMenu.jsx";

export const Navigation = () => {
    const isLoggedIn = useSelector(selectIsLoggedIn);

    return (
        <>
            <nav>
                <Link to="/">Home</Link>
                { isLoggedIn && <Link to="/contacts">Contacts</Link> }
            </nav>
            {isLoggedIn ? <UserMenu /> : <AuthNav />}
        </>
    )
};