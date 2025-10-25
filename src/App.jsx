/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import {
  AuthorizationContext,
  LocalizationContext,
  ThemeContext,
} from "./contexts/LocaleContext";
import { getUserLogged } from "./utils/network-data";
import { paths } from "./routes/paths";
import { NavigationBarFront } from "./components/NavigationBarFront";

export const App = () => {
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [selectedLocale, setSelectedLocale] = useState(
    localStorage.getItem("localization") || "id"
  );
  const [activeTheme, setActiveTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const initializeAuthenticatedUser = async () => {
    const { error, data } = await getUserLogged();
    if (!error) {
      setAuthenticatedUser(data);
    }
  };

  useEffect(() => {
    initializeAuthenticatedUser();
    if (activeTheme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      document.body.classList.remove("dark");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      document.body.classList.add("dark");
    }
  }, []);

  const handleToggleTheme = () => {
    localStorage.setItem("theme", activeTheme === "light" ? "dark" : "light");
    setActiveTheme((previousTheme) =>
      previousTheme === "light" ? "dark" : "light"
    );

    if (activeTheme === "light") {
      document.documentElement.setAttribute("data-theme", "dark");
      document.body.classList.add("dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      document.body.classList.remove("dark");
    }
  };

  const handleToggleLocale = () => {
    localStorage.setItem(
      "localization",
      selectedLocale === "id" ? "en" : "id"
    );
    setSelectedLocale((previousLocale) =>
      previousLocale === "id" ? "en" : "id"
    );
  };

  const authorizationContextValue = useMemo(
    () => ({
      authenticatedUser,
      setAuthenticatedUser,
    }),
    [authenticatedUser]
  );

  const localeContextValue = useMemo(
    () => ({
      selectedLocale,
      handleToggleLocale,
    }),
    [selectedLocale]
  );

  const themeContextValue = useMemo(
    () => ({
      activeTheme,
      handleToggleTheme,
    }),

    [activeTheme]
  );

  return (
    <AuthorizationContext.Provider value={authorizationContextValue}>
      <LocalizationContext.Provider value={localeContextValue}>
        <ThemeContext.Provider value={themeContextValue}>
          <>
            <header>
              <NavigationBarFront />
            </header>
            <main>
              <Routes>
                {paths.map((routeConfiguration, routeIndex) => (
                  <Route key={routeIndex} {...routeConfiguration} />
                ))}
              </Routes>
            </main>
          </>
        </ThemeContext.Provider>
      </LocalizationContext.Provider>
    </AuthorizationContext.Provider>
  );
};
