import { useSelector } from "react-redux";

import { Navigate } from "react-router-dom";

import { selectIsLoggedIn } from "../../redux/auth/selectors";

export const PrivateRoute = ({ component: Component, redirectTo }) => {
    const isLogginedIn = useSelector(selectIsLoggedIn);

    if(isLogginedIn) return <Component/>;
    return <Navigate to={redirectTo} replace={true} />;
};