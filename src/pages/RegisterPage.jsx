import React from "react";
import { Link } from "react-router-dom";
import { useLocalization } from "../hooks/useLocalization";
import { useNavigate } from "react-router-dom";
import { useInput } from "../hooks/useInput";
import { register } from "../utils/network-data";
import { FiBookOpen } from "react-icons/fi";

export const RegisterPage = () => {
  const [fullName, setFullName] = useInput("");
  const [emailAddress, setEmailAddress] = useInput("");
  const [passwordValue, setPasswordValue] = useInput("");
  const [confirmPasswordValue, setConfirmPasswordValue] = useInput("");
  const navigate = useNavigate();
  const localizedText = useLocalization("registerPage");

  const handleSignUp = async (userPayload) => {
    const { error } = await register(userPayload);

    if (!error) {
      navigate("/login");
    }
  };

  return (
    <div>
      <section className="lg:mt-10 lg:mb-10 flex justify-center lg:gap-32">
        <div className="text-center md:relative md:scale-75 lg:scale-100 md:visible invisible absolute scale-0">
          <FiBookOpen size={100} title={localizedText.add} className="flex items-center m-auto text-primary dark:text-secondary" alt="ilustrasi-halaman-daftar"/>
          <h1 className="font-bold text-5xl w-96 text-primary dark:text-secondary">
            {localizedText.heroTitle}
          </h1>
          <h3 className="font-bold text-2xl mt-6 text-primary dark:text-secondary">
            {localizedText.heroText}
          </h3>
          <div className="md:absolute md:scale-0 text-primary dark:text-secondary">
            <h3 className="font-bold text-2xl">
              {localizedText.registerLabel}
            </h3>
            <p className="font-semibold">{localizedText.registerText}</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (passwordValue === confirmPasswordValue) {
                handleSignUp({
                  name: fullName,
                  email: emailAddress,
                  password: passwordValue,
                });
              } else {
                alert(`${localizedText.passwordAlert}`);
              }
            }}
          >
            <div className="block mx-auto mt-5">
              <label className=" block text-sm font-medium text-primary text-left dark:text-secondary">
                {localizedText.labelName}
              </label>
              <input
                type="text"
                className="mt-1 px-3 py-2 bg-white border shadow-sm border-slate-300 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-sky-500 block w-full rounded-md sm:text-sm focus:ring-1 text-primary dark:bg-gray-600 dark:text-secondary"
                placeholder={localizedText.namePlaceholder}
                value={fullName}
                onChange={setFullName}
                required
              />
            </div>
            <div className="block mx-auto mt-5">
              <label className=" block text-sm font-medium text-primary text-left dark:text-secondary">
                Email
              </label>
              <input
                type="email"
                className="mt-1 px-3 py-2 bg-white border shadow-sm border-slate-300 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-sky-500 block w-full rounded-md sm:text-sm focus:ring-1 text-primary dark:bg-gray-600 dark:text-secondary"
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
            <div className="block mx-auto mt-5">
              <label className=" block text-sm font-medium text-primary text-left dark:text-secondary">
                {localizedText.confirmPassword}
              </label>
              <input
                type="password"
                className="mt-1 px-3 py-2 bg-white border shadow-sm border-slate-300 placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-sky-500 block w-full rounded-md sm:text-sm focus:ring-1 text-primary dark:bg-gray-600 dark:text-secondary"
                placeholder={localizedText.passwordConfPlaceholder}
                value={confirmPasswordValue}
                onChange={setConfirmPasswordValue}
                required
              />
            </div>
            <div className="grid place-items-center mt-5">
              <button
                type="submit"
                className="bg-sky-400 hover:bg-sky-500 w-40 h-9 drop-shadow-lg font-semibold text-base rounded-md text-primary dark:text-secondary dark:bg-cyan-500"
              >
                {localizedText.registerBtn}
              </button>
            </div>
          </form>
          <p className="mt-5 text-center font-light text-primary dark:text-secondary">
            {localizedText.accountAsk}
            <Link
              to={"/login"}
              className="text-blue-600 font-normal dark:text-cyan-500"
            >
              {localizedText.loginAsk}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};
