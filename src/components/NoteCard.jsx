import React from "react";
import { useNavigate } from "react-router-dom";
import parser from "html-react-parser";
import PropTypes from "prop-types";
import { showFormattedDate } from "../utils/showFormattedDate";
import { LocalizationContext } from "../contexts/LocaleContext";

export const NoteCard = ({ note }) => {
  const { id, title, body, createdAt } = note;
  const { selectedLocale } = React.useContext(LocalizationContext);
  const localeCode = selectedLocale === "id" ? "id-ID" : "en-US";
  const navigate = useNavigate();

  return (
    <div className="relative group h-fit cursor-pointer hover:scale-105 drop-shadow-md"
      onClick={() => {
        navigate(`/notes/${id}`);
      }}
    >
      <div className="bg-green-700 max-w-[450px] xl:min-h-[250px] lg:min-h-[300px] md:min-h-[280px] min-h-[300px] rounded-lg items-center m-auto p-5 text-white relative">
        <div className="flex justify-between items-center font-bold">
          <h1
            className="text-base"
          >
            {title}
          </h1>
          <p className="text-sm">{showFormattedDate(createdAt, localeCode)}</p>
        </div>

        <div className="flex flex-col">
          <p className="mt-3 text-sm">
            {parser(body)}
            <br />
            <br />
            <br />
          </p>
        </div>
      </div>
    </div>
  );
};

NoteCard.propTypes = {
  note: PropTypes.object.isRequired,
};
