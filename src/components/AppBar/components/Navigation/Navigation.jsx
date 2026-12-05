import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { selectIsLoggedIn } from "../../../../redux/auth/selectors.js";

import { AuthNav } from "../AuthNav/AuthNav.jsx";
import { UserMenu } from "../UserMenu/UserMenu.jsx";

const textStyle = "text-[#2B312F] text-2xl font-bold";

export const Navigation = () => {
    const isLoggedIn = useSelector(selectIsLoggedIn);

    return (
        <>
            <nav>
                <Link className={textStyle} to="/">Home</Link>
                { isLoggedIn && <Link className={textStyle} to="/contacts">Contacts</Link> }
            </nav>
            {isLoggedIn ? <UserMenu textStyle={textStyle} /> : <AuthNav textStyle={textStyle} />}
        </>
    )
};