import React, { useContext } from "react";
import {
  AuthorizationContext,
  LocalizationContext,
} from "../contexts/LocaleContext";
import { useLocalization } from "../hooks/useLocalization";
import { ThemeContext } from "../contexts/LocaleContext";
import { FiLogOut, FiMoon, FiSun, FiFolder } from "react-icons/fi";
import { useNavigate, Link } from "react-router-dom";

export const NavigationBarFront = () => {
  const { authenticatedUser, setAuthenticatedUser } =
    useContext(AuthorizationContext);
  const { handleToggleLocale } = useContext(LocalizationContext);
  const { activeTheme, handleToggleTheme } = useContext(ThemeContext);

  const localizedText = useLocalization("navFront");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    setAuthenticatedUser(null);
    navigate("/");
  };

  return (
    <nav className="flex md:justify-between items-center px-8 md:px-16 md:flex-row flex-col gap-3 py-4 border-b-2 border-slate-300 dark:border-slate-700">
      <div className="flex">
        <Link
          to={"/"}
          className="text-3xl font-bold text-green-700 drop-shadow-md"
        >
          Notes App
        </Link>
      </div>
      {authenticatedUser && (
        <div className="text-lg font-semibold text-slate-700 dark:text-slate-200">
          Hi, {authenticatedUser.name}!
        </div>
      )}
      <div className="flex items-center gap-3">
        {authenticatedUser && (
          <Link
            to={"/arsip"}
            className="bg-gray-400/25 p-2 flex items-center rounded-full hover:scale-110 text-primary dark:text-slate-300"
            title={localizedText.archive}
            aria-label={localizedText.archive}
          >
            <FiFolder size={"1.2em"} />
          </Link>
        )}
        <button onClick={handleToggleTheme}>
          {activeTheme === "light" ? (
            <div className="bg-amber-200/50 p-2 flex items-center rounded-full hover:scale-110 text-amber-500">
              <FiSun size={"1.2em"} title={localizedText.changeClr} />
            </div>
          ) : (
            <div className="bg-gray-50/25 p-2 flex items-center rounded-full hover:scale-110 text-slate-300">
              <FiMoon size={"1.2em"} title={localizedText.changeClr} />
            </div>
          )}
        </button>
        <button
          onClick={handleToggleLocale}
          className="bg-gray-400/25 p-2 flex items-center rounded-full hover:scale-110"
        >
          {localizedText.flag}
        </button>
        {authenticatedUser && (
          <button
            className="bg-gray-400/25 p-2 flex items-center rounded-full hover:scale-110"
            onClick={() => handleLogout()}
          >
            <div className="text-primary dark:text-slate-300">
              <FiLogOut size={"1.2em"} title={localizedText.logout} />
            </div>
          </button>
        )}
      </div>
    </nav>
  );
};
