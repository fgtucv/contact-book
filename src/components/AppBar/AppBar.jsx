import { Container } from "../Container/Container.jsx";
import { Navigation } from "./components/Navigation/Navigation.jsx";

export const AppBar = () => (
    <header>
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-ink py-4">
            <Navigation />
        </Container>
    </header>
);
