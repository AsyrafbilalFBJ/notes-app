import React from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { useLocalization } from "../hooks/useLocalization";

export const PageEmpty = () => {
  const navigate = useNavigate();
  const localizedText = useLocalization("pageEmpty");

  return (
    <section className="flex items-center h-full p-16 ">
      <div className="container flex flex-col items-center justify-center px-5 mx-auto my-8">
        <div className="max-w-md text-center ">
          <h2 className="mb-8 font-extrabold text-9xl text-slate-500 dark:text-secondary">
            404
          </h2>
          <p className="text-2xl font-semibold md:text-3xl text-slate-500 dark:text-secondary">
            {localizedText.opps}
          </p>
          <p className="m-4  text-gray-400 ">{localizedText.massage}</p>
          <button
            className="flex items-center gap-3 m-auto bg-teal-500 hover:bg-teal-600 drop-shadow-lg px-4 py-2 rounded-full text-white"
            onClick={() => navigate(-1)}
          >
            <FiArrowLeft size={25} />
            <p className="font-semibold text-lg">{localizedText.back}</p>
          </button>
        </div>
      </div>
    </section>
  );
};
