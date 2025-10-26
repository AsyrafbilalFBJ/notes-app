import React, { useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthorizationContext } from "../contexts/LocaleContext";
import { useInput } from "../hooks/useInput";
import { useLocalization } from "../hooks/useLocalization";
import { login, putAccessToken, getUserLogged } from "../utils/network-data";
import { FiBookOpen } from "react-icons/fi";

export const LoginPage = () => {
  const [emailAddress, setEmailAddress] = useInput("");
  const [passwordValue, setPasswordValue] = useInput("");
  const { setAuthenticatedUser } = useContext(AuthorizationContext);

  const navigate = useNavigate();
  const localizedText = useLocalization("loginPage");

  const handleSignIn = async (credentials) => {
    const { error, data } = await login(credentials);
    if (!error) {
      putAccessToken(data.accessToken);
      const { error: userError, data: userData } = await getUserLogged();
      if (!userError) {
        setAuthenticatedUser(userData);
      }
      navigate("/");
    }
  };

  return (
    <div>
      <section className="lg:mt-10 lg:mb-10 flex justify-center lg:gap-32">
        <div className="text-center md:relative md:scale-75 lg:scale-100 md:visible invisible absolute scale-0">
          <FiBookOpen size={100} title={localizedText.add} className="flex items-center m-auto text-primary dark:text-secondary" alt="ilustrasi-halaman-masuk"/>
          <h1 className="font-bold text-5xl text-center w-96 text-primary dark:text-secondary ">
            {localizedText.heroTitle}
          </h1>
          <h3 className="font-bold text-2xl text-center mt-6 text-primary dark:text-secondary">
            {localizedText.heroText}
          </h3>
          <div className="md:absolute md:scale-0 text-primary dark:text-secondary">
            <h3 className="font-bold text-2xl">{localizedText.loginLabel}</h3>
            <p className="font-semibold">{localizedText.loginText}</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleSignIn({ email: emailAddress, password: passwordValue });
            }}
          >
            <div className="block mx-auto mt-5">
              <label className=" block text-sm font-medium text-primary text-left dark:text-secondary">
                Email
              </label>
              <input
                type="text"
                className="mt-1 px-3 py-2 bg-white border shadow-sm border-slate-300 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-sky-500 block w-full rounded-md sm:text-sm focus:ring-1 text-primary dark:bg-gray-600 dark:text-secondary "
                placeholder={localizedText.emailPlaceholder}
                value={emailAddress}
                onChange={setEmailAddress}
                required
              />
            </div>
            <div className="block mx-auto mt-5">
              <label className=" block text-sm font-medium text-primary text-left dark:text-secondary">
                Password
              </label>
              <input
                type="password"
                className="mt-1 px-3 py-2 bg-white border shadow-sm border-slate-300 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-sky-500 block w-full rounded-md sm:text-sm focus:ring-1 text-primary dark:bg-gray-600 dark:text-secondary"
                placeholder={localizedText.passwordPlaceholder}
                value={passwordValue}
                onChange={setPasswordValue}
                required
              />
            </div>
            <div className="grid place-items-center mt-5">
              <button
                type="submit"
                className="bg-sky-400 hover:bg-sky-500 w-40 h-9 drop-shadow-lg font-semibold text-base rounded-md text-primary dark:text-secondary dark:bg-cyan-500"
              >
                {localizedText.loginBtn}
              </button>
            </div>
          </form>
          <p className="mt-5 text-center font-light text-primary dark:text-secondary">
            {localizedText.accountAsk}
            <Link
              to={"/register"}
              className="text-blue-600 font-normal dark:text-cyan-500"
            >
              {localizedText.registerAsk}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};
