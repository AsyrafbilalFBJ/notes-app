import React from "react";
import { FiTrash2 } from "react-icons/fi";
import PropTypes from "prop-types";
import { deleteNote } from "../utils/network-data";
import { useLocalization } from "../hooks/useLocalization";

export const NoteDelete = ({
  noteId,
  refreshActiveNotes,
  refreshArchivedNotes,
  noteStatus,
}) => {
  const localizedText = useLocalization("noteDelete");

  const handleDeleteNote = async (targetNoteId) => {
    try {
      await deleteNote(targetNoteId);
      if (noteStatus === "note") {
        refreshActiveNotes();
      } else {
        refreshArchivedNotes();
      }
    } catch (error) {
      throw new Error(`Error: ${error}`);
    }
  };

  return (
    <div>
      <button
        title={localizedText.delete}
        className="p-2 rounded-lg bg-red-400 hover:bg-red-500 text-white "
        onClick={(event) => {
          event.stopPropagation();
          handleDeleteNote(noteId);
        }}
      >
        <FiTrash2 size={20} />
      </button>
    </div>
  );
};

NoteDelete.propTypes = {
  noteId: PropTypes.string.isRequired,
  refreshActiveNotes: PropTypes.func,
  refreshArchivedNotes: PropTypes.func,
  noteStatus: PropTypes.string.isRequired,
};
