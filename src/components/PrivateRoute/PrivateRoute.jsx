import { Navigate } from "react-router-dom";

export const PrivateRoute = ({ component: Component, isLogginedIn, redirectTo }) => {
    if(isLogginedIn) return <Component/>;
    return <Navigate to={redirectTo} replace={true} />;
};