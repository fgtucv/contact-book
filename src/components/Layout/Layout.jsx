import { Outlet } from "react-router-dom";

import { AppBar } from "../AppBar/AppBar.jsx";

export const Layout = ({ children }) => {
    return (
        <>
            <AppBar/>
            <Outlet/>
        </>
    )
};