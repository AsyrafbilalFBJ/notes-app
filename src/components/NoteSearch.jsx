import React from "react";
import PropTypes from "prop-types";
import { useLocalization } from "../hooks/useLocalization";

export const NoteSearch = ({ searchQuery, onSearchQueryChange }) => {
  const localizedText = useLocalization("noteSearch");

  return (
    <div className="flex justify-end">
      <input
        type="text"
        className="w-full mx-8 md:mx-16 mt-6 px-6 py-3 bg-slate-50 border border-slate-300 placeholder-slate-400 focus:outline-none focus:border-green-700 focus:ring-green-800 block rounded-xl sm:text-sm focus:ring-1 text-slate-500 dark:bg-gray-600 dark:text-secondary drop-shadow-md"
        placeholder={localizedText.placeholder}
        name="search"
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
      />
    </div>
  );
};

NoteSearch.propTypes = {
  searchQuery: PropTypes.string.isRequired,
  onSearchQueryChange: PropTypes.func.isRequired,
};
