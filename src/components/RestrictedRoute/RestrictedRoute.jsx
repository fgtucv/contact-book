import { Navigate } from "react-router-dom";

export const RestrictedRoute = ({ component: Component, isLogginedIn, redirectTo }) => {
    if (isLogginedIn) return <Navigate to={redirectTo} replace={true} />;
    return <Component />;
};