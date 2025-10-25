import React from "react";
import PropTypes from "prop-types";
import { FiFileText  } from "react-icons/fi";
import { useLocalization } from "../hooks/useLocalization";

export const NoteEmpty = ({ className }) => {
  const localizedText = useLocalization("noteEmpty");

  return (
    <div className={className}>
      <section className="mt-20">
        <FiFileText size={150} className="flex items-center m-auto text-primary dark:text-secondary" title={localizedText.none} />
        <div className="flex flex-col items-center">
          <h3 className="font-bold text-lg dark:text-secondary">
            {localizedText.none}
          </h3>
          <p className="text-sm text-center dark:text-secondary">
            {localizedText.p} <br />
            {localizedText.ptwo}
          </p>
        </div>
      </section>
    </div>
  );
};

NoteEmpty.propTypes = {
  className: PropTypes.string,
};
