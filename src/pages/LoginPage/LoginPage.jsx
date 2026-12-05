import { Container } from "../../components/Container/Container.jsx";

import { LoginForm } from "./components/LoginForm/LoginForm.jsx";

export const LoginPage = () => {
    return (
        <Container className="py-10">
            <LoginForm />
        </Container>
    );
};