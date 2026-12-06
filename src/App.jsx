import { useEffect, useRef } from "react";
import { Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { getCurrentUserOperation } from "./redux/auth/operations.js";
import { selectToken } from "./redux/auth/selectors.js";

import { Layout } from "./components/Layout/Layout.jsx";
import { PrivateRoute } from "./components/PrivateRoute/PrivateRoute.jsx";
import { RestrictedRoute } from "./components/RestrictedRoute/RestrictedRoute.jsx";

import { HomePage } from "./pages/HomePage/HomePage.jsx";
import { ContactsPage } from "./pages/ContactsPage/ContactsPage.jsx";
import { LoginPage } from "./pages/LoginPage/LoginPage.jsx";
import { RegistrationPage } from "./pages/RegistrationPage/RegistrationPage.jsx";

function App() {
  const dispatch = useDispatch();

  const token = useSelector(selectToken);
  const initialToken = useRef(token);

  useEffect(() => {
    const savedToken = initialToken.current;
    initialToken.current = null;

    if (savedToken) dispatch(getCurrentUserOperation(savedToken));
  }, [dispatch]);

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/contacts"
            element={
              <PrivateRoute
                component={ContactsPage}
                redirectTo="/login"
              />
            }
          />
          <Route
            path="/login"
            element={
              <RestrictedRoute
                component={LoginPage}
                redirectTo="/"
              />
            }
          />
          <Route
            path="/register"
            element={
              <RestrictedRoute
                component={RegistrationPage}
                redirectTo="/"
              />
            }
          />
        </Route>
      </Routes>
    </>
  )
}

export default App
