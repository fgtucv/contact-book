import { Link } from "react-router-dom";

export const AuthNav = ({ linkStyle }) => (
    <nav aria-label="Account" className="flex flex-wrap items-center gap-6 sm:gap-9">
        <Link className={linkStyle} to="/register">Register</Link>
        <Link className={linkStyle} to="/login">Log in</Link>
    </nav>
);
