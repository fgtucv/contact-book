import { useState } from "react";

import { NavLink } from "react-router-dom";

import { Container } from "../Container/Container.jsx";

export const Header = () => {
    const [page, setPage] = useState("Home")

    return (
        <header>
            <Container>
                <h1>{page}</h1>
                <nav>
                    <NavLink to="/login" />
                    <NavLink to="/register" />
                </nav>
            </Container>
        </header>
    )
};