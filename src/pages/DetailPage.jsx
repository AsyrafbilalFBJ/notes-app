/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { NoteEmpty } from "../components/NoteEmpty";
import { NoteDetail } from "../components/NoteDetail";
import { archiveNote, deleteNote, getNote, unarchiveNote } from "../utils/network-data";
import { OnLoading } from "../components/OnLoading";

export const DetailPage = () => {
  const { id: noteId } = useParams();
  const navigate = useNavigate();
  const [noteDetails, setNoteDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchNoteDetails = async () => {
    try {
      setIsLoading(true);
      const { error, data } = await getNote(noteId);
      if (!error) {
        setNoteDetails(data);
      }
    } catch (error) {
      throw new Error(`Error: ${error}`);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchNoteDetails();
  }, []);

  const handleToggleArchive = async () => {
    if (!noteDetails) {
      return;
    }

    try {
      if (noteDetails.archived) {
        await unarchiveNote(noteId);
      } else {
        await archiveNote(noteId);
      }
      setNoteDetails((previousDetails) =>
        previousDetails
          ? { ...previousDetails, archived: !previousDetails.archived }
          : previousDetails
      );
      navigate("/");
    } catch (error) {
      throw new Error(`Error: ${error}`);
    }
  };

  const handleDeleteNote = async () => {
    try {
      setIsLoading(true);
      await deleteNote(noteId);
      navigate("/");
    } catch (error) {
      throw new Error(`Error: ${error}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {isLoading ? (
        <OnLoading />
      ) : (
        <div>
          {!noteDetails ? (
            <NoteEmpty className="absolute top-72 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          ) : (
            !!noteDetails && (
              <NoteDetail
                note={noteDetails}
                isArchived={noteDetails.archived}
                onToggleArchive={handleToggleArchive}
                onDelete={handleDeleteNote}
              />
            )
          )}
        </div>
      )}
    </>
  );
};
