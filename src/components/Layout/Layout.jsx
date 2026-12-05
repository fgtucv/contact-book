import { Outlet } from "react-router-dom";

import { AppBar } from "../AppBar/AppBar.jsx";

export const Layout = () => (
    <div className="flex min-h-dvh flex-col">
        <AppBar />
        <main className="flex flex-1 flex-col">
            <Outlet />
        </main>
    </div>
);
