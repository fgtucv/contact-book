import { useSelector } from "react-redux";

import { Navigate } from "react-router-dom";

import { selectIsLoggedIn } from "../../redux/auth/selectors";

export const RestrictedRoute = ({ component: Component, redirectTo }) => {
    const isLogginedIn = useSelector(selectIsLoggedIn);

    if (isLogginedIn) return <Navigate to={redirectTo} replace={true} />;
    return <Component />;
};