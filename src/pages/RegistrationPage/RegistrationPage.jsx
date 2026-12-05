import { Container } from "../../components/Container/Container.jsx";

import { RegistrationForm } from "./componets/RegistrationForm/RegistrationForm.jsx";

export const RegistrationPage = () => {
    return (
        <Container>
            <h1 className="sr-only">Register</h1>
            <RegistrationForm />
        </Container>
    );
};