import { Link } from "react-router-dom";

export const AuthNav = ({ textStyle }) => {
    return( 
        <nav className="flex gap-8">
            <Link className={textStyle} to="/register">Register</Link>
            <Link className={textStyle} to="/login">Log in</Link>
        </nav>
    )
};