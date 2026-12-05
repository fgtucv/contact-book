import { FormField } from "../../../../components/FormField/FormField.jsx";

export const LoginForm = () => {
    return (
        <form action="">
            <FormField placeholder="Email" type="email" id="login-email" />

            <FormField placeholder="Password" type="password" id="login-password" />
            
            <button type="submit">Log in</button>
        </form>
    )
};