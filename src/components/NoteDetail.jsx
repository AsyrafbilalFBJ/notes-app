import React from "react";
import { showFormattedDate } from "../utils/showFormattedDate";
import parser from "html-react-parser";
import PropTypes from "prop-types";
import { LocalizationContext } from "../contexts/LocaleContext";
import { useLocalization } from "../hooks/useLocalization";
import { FiFolderPlus, FiFolderMinus, FiTrash2 } from "react-icons/fi";

export const NoteDetail = ({ note, onDelete, onToggleArchive, isArchived }) => {
  const { title, createdAt, body } = note;
  const { selectedLocale } = React.useContext(LocalizationContext);
  const formattedDateLocale = selectedLocale === "id" ? "en" : "id";
  const archiveText = useLocalization("noteCard");
  const deleteText = useLocalization("noteDelete");
  const archiveButtonClasses = isArchived
    ? "bg-teal-500 hover:bg-teal-600"
    : "bg-emerald-500 hover:bg-emerald-600";

  return (
    <div>
      <div className="rounded-xl p-12 bg-green-700 m-16 text-white drop-shadow-md">
        <div className="flex items-center justify-between">
          <h1 className="my-5 font-bold text-6xl ">{title}</h1>
          <p className="text-xl">
            {showFormattedDate(createdAt, formattedDateLocale)}
          </p>
        </div>
        <p className="mt-2 text-xl leading-10">{parser(body)}</p>
      </div>
      <div className="fixed right-0 bottom-0 z-50 flex flex-col gap-3 mx-8 md:mx-16 my-6">
        <button
          className={`p-3 rounded-full text-white ${archiveButtonClasses}`}
          onClick={onToggleArchive}
        >
          {isArchived ? (
            <FiFolderMinus size={25} title={archiveText.unarch} />
          ) : (
            <FiFolderPlus size={25} title={archiveText.arch} />
          )}
        </button>
        <button
          className="p-3 rounded-full text-white bg-red-500 hover:bg-red-600"
          onClick={onDelete}
        >
          <FiTrash2 size={25} title={deleteText.delete} />
        </button>
      </div>
    </div>
  );
};

NoteDetail.propTypes = {
  note: PropTypes.object.isRequired,
  onDelete: PropTypes.func.isRequired,
  onToggleArchive: PropTypes.func.isRequired,
  isArchived: PropTypes.bool.isRequired,
};
