import { Container } from "../Container/Container.jsx";
import { Navigation } from "./components/Navigation/Navigation.jsx";

export const AppBar = () => {
    return (
        <Container className="justify-between border-b-2 border-[#2B312F] py-4">
            <Navigation/>
        </Container>
    )
};