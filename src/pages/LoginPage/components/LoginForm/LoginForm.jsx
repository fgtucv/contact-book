import { useState } from "react";
import { toast } from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";

import { selectStatus } from "../../../../redux/auth/selectors.js";
import { loginOpreration } from "../../../../redux/auth/operations.js";

import { FormField } from "../../../../components/FormField/FormField.jsx";

export const LoginForm = () => {
    const dispatch = useDispatch();

    const status = useSelector(selectStatus);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!email.trim() || !password) {
            toast.error("Enter your email and password.");
            return;
        }

        dispatch(loginOpreration({ email, password }));
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <FormField
                placeholder="Email"
                type="email"
                onInvalid={(event) => {
                    event.preventDefault();
                    toast.error("Enter a valid email address.", { id: "invalid-email" });
                }}
                id="login-email"
                value={email}
                setValue={setEmail}
            />

            <FormField
                placeholder="Password"
                type="password"
                id="login-password"
                value={password}
                setValue={setPassword}
            />

            <button className="button button-neutral" disabled={status === "loading"} type="submit">
                { status === "loading" ? "Logging in…" : "Log in" }
            </button>
        </form>
    )
};
