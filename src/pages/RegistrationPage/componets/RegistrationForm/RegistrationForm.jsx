import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import { selectStatus, selectError } from "../../../../redux/auth/selectors.js";
import { registerOpreration } from "../../../../redux/auth/operations.js";

import { FormField } from "../../../../components/FormField/FormField.jsx";


export const RegistrationForm = () => {
    const dispatch = useDispatch();

    const status = useSelector(selectStatus);
    const error = useSelector(selectError);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const sumbmitHandler = (event) => {
        event.preventDefault();

        if (name.length === 0) return;
        if (email.length === 0) return;
        if (password.length === 0) return;

        dispatch(registerOpreration({ name, email, password }));
    };

    return (
        <form className="flex flex-col gap-4" action="">
            { status === "failed" && <span className="text-red-600">{ error }</span> }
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
                type="button"
                onClick={sumbmitHandler}
            >
                { status === "loading" ? "Registration..." : "Register" }
            </button>
        </form>
    )
};
