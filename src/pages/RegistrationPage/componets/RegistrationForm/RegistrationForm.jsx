import { useState } from "react";
import { toast } from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";

import { selectStatus } from "../../../../redux/auth/selectors.js";
import { registerOpreration } from "../../../../redux/auth/operations.js";

import { FormField } from "../../../../components/FormField/FormField.jsx";


export const RegistrationForm = () => {
    const dispatch = useDispatch();

    const status = useSelector(selectStatus);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!name.trim() || !email.trim() || !password) {
            toast.error("Enter your name, email and password.");
            return;
        }

        dispatch(registerOpreration({ name, email, password }));
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <FormField
                placeholder="Name"
                type="text"
                id="register-name"
                value={name}
                setValue={setName}
            />

            <FormField
                placeholder="Email"
                type="email"
                onInvalid={(event) => {
                    event.preventDefault();
                    toast.error("Enter a valid email address.", { id: "invalid-email" });
                }}
                id="register-email"
                value={email}
                setValue={setEmail}
            />

            <FormField
                placeholder="Password"
                type="password"
                id="register-password"
                value={password}
                setValue={setPassword}
            />

            <button
                className="button button-neutral"
                type="submit"
                disabled={status === "loading"}
            >
                { status === "loading" ? "Registering…" : "Register" }
            </button>
        </form>
    )
};
