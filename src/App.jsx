import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import { selectIsLoggedIn } from "./redux/auth/selectors.js";

import { Layout } from "./components/Layout/Layout.jsx";
import { PrivateRoute } from "./components/PrivateRoute/PrivateRoute.jsx";
import { RestrictedRoute } from "./components/RestrictedRoute/RestrictedRoute.jsx";

import { HomePage } from "./pages/HomePage/HomePage.jsx";
import { ContactsPage } from "./pages/ContactsPage/ContactsPage.jsx";
import { LoginPage } from "./pages/LoginPage/LoginPage.jsx";
import { RegistrationPage } from "./pages/RegistrationPage/RegistrationPage.jsx";

function App() {
  const isLogginedIn = useSelector(selectIsLoggedIn);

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
                isLogginedIn={isLogginedIn}
                redirectTo="/login"
              />
            }
          />
          <Route
            path="/login"
            element={
              <RestrictedRoute
                component={LoginPage}
                isLogginedIn={isLogginedIn}
                redirectTo="/"
              />
            }
          />
          <Route
            path="/register"
            element={
              <RestrictedRoute
                component={RegistrationPage}
                isLogginedIn={isLogginedIn}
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
