import { FormField } from "../../../../components/FormField/FormField.jsx";

export const RegistrationForm = () => {
    return (
        <form action="">
            <FormField placeholder="Name" type="text" id="login-name" />

            <FormField placeholder="Email" type="email" id="login-email" />

            <FormField placeholder="Password" type="password" id="login-password" />

            <FormField placeholder="Verif password" type="password" id="login-verif" />
            
            <button type="submit">Register</button>
        </form>
    )
};