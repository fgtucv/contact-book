import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { selectStatus, selectError } from "../../../../redux/auth/selectors.js";
import { loginOpreration } from "../../../../redux/auth/operations.js";

import { FormField } from "../../../../components/FormField/FormField.jsx";

export const LoginForm = () => {
    const dispatch = useDispatch();

    const status = useSelector(selectStatus);
    const error = useSelector(selectError);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const sumbmitHandler = (event) => {
        event.preventDefault();

        if (email.length === 0) return;
        if (password.length === 0) return;

        dispatch(loginOpreration({ email, password }));
    };

    return (
        <form className="flex flex-col gap-4" action="">
            {status === "failed" && <span className="text-red-600">{error}</span>}
            <FormField
                placeholder="Email"
                type="email"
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

            <button onClick={sumbmitHandler} type="submit">
                { status === "loading" ? "Logined..." : "Log in" }
            </button>
        </form>
    )
};
