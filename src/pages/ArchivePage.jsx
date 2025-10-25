/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { NoteCard } from "../components/NoteCard";
import { NoteEmpty } from "../components/NoteEmpty";
import { NoteSearch } from "../components/NoteSearch";
import { AddNote } from "../components/AddNote";
import { getArchivedNotes } from "../utils/network-data";
import { OnLoading } from "../components/OnLoading";
import { useLocalization } from "../hooks/useLocalization";

export const ArchivePage = () => {
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [allArchivedNotes, setAllArchivedNotes] = useState([]);
  const [isInitialDataLoaded, setIsInitialDataLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchParameters, setSearchParameters] = useSearchParams();

  const searchQuery = searchParameters.get("title") || "";

  const localizedText = useLocalization("archivePage");

  const handleSearchParamsChange = (title) => {
    setSearchParameters({ title });
  };

  const fetchArchivedNotes = async () => {
    try {
      setIsLoading(true);
      const { error, data } = await getArchivedNotes();
      if (!error) {
        setArchivedNotes(data);
        setAllArchivedNotes(data);
        setIsInitialDataLoaded(true);
      }
    } catch (error) {
      throw new Error(`ErrorL ${error}`);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (!isInitialDataLoaded) {
      fetchArchivedNotes();
    }

    if (isInitialDataLoaded) {
      if (!searchQuery) {
        setArchivedNotes(allArchivedNotes);
      } else {
        const lowercaseQuery = searchQuery.toLowerCase();
        setArchivedNotes(
          allArchivedNotes.filter((note) =>
            note.title.toLowerCase().includes(lowercaseQuery)
          )
        );
      }
    }
  }, [searchQuery, isInitialDataLoaded, allArchivedNotes]);

  return (
    <div>
      <h1 className="mx-8 md:mx-16 text-center font-bold text-3xl mt-5 text-green-700 drop-shadow-md">
        {localizedText.header}
      </h1>

      <NoteSearch
        searchQuery={searchQuery}
        onSearchQueryChange={handleSearchParamsChange}
      />

      {isLoading ? (
        <OnLoading />
      ) : (
        <div className="mx-8 md:mx-16 my-6 grid sm:grid-cols-2 md:grid-cols-2 gap-5 lg:grid-cols-3 relative">
          {archivedNotes.length === 0 ? (
            <NoteEmpty className="absolute top-36 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          ) : (
            !!archivedNotes &&
            archivedNotes.map((noteItem, noteIndex) => (
              <NoteCard key={noteIndex} note={noteItem} />
            ))
          )}
        </div>
      )}
      <AddNote />
    </div>
  );
};
