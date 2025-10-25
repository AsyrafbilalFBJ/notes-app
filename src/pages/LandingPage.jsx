/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { NoteCard } from "../components/NoteCard";
import { NoteEmpty } from "../components/NoteEmpty";
import { NoteSearch } from "../components/NoteSearch";
import { AddNote } from "../components/AddNote";
import { getActiveNotes } from "../utils/network-data";
import { OnLoading } from "../components/OnLoading";
import { useLocalization } from "../hooks/useLocalization";

export const LandingPage = () => {
  const [activeNotes, setActiveNotes] = useState([]);
  const [allActiveNotes, setAllActiveNotes] = useState([]);
  const [isInitialDataLoaded, setIsInitialDataLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [searchParameters, setSearchParameters] = useSearchParams();
  const searchQuery = searchParameters.get("title") || "";
  const handleSearchParamsChange = (title) => {
    setSearchParameters({ title });
  };

  const localizedText = useLocalization("landingPage");

  const fetchActiveNotes = async () => {
    try {
      setIsLoading(true);
      const { error, data } = await getActiveNotes();

      if (!error) {
        setActiveNotes(data);
        setAllActiveNotes(data);
        setIsInitialDataLoaded(true);
      }
    } catch (error) {
      throw new Error(`Error: ${error}`);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (!isInitialDataLoaded) {
      fetchActiveNotes();
    }

    if (isInitialDataLoaded) {
      if (!searchQuery) {
        setActiveNotes(allActiveNotes);
      } else {
        const lowercaseQuery = searchQuery.toLowerCase();
        setActiveNotes(
          allActiveNotes.filter((note) =>
            note.title.toLowerCase().includes(lowercaseQuery)
          )
        );
      }
    }
  }, [searchQuery, isInitialDataLoaded, allActiveNotes]);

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
          {activeNotes.length === 0 ? (
            <NoteEmpty className="absolute top-36 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          ) : (
            !!activeNotes &&
            activeNotes.map((noteItem, noteIndex) => (
              <NoteCard
                key={noteIndex}
                note={noteItem}
              />
            ))
          )}
        </div>
      )}
      <AddNote />
    </div>
  );
};
