import { Container } from "../../components/Container/Container.jsx";

import { LoginForm } from "./components/LoginForm/LoginForm.jsx";

export const LoginPage = () => {
    return (
        <Container>
            <h1 className="sr-only">Log in</h1>
            <LoginForm />
        </Container>
    );
};