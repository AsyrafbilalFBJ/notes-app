import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addNote } from "../utils/network-data";
import { FiCheck } from "react-icons/fi";
import { useInput } from "../hooks/useInput";
import { useLocalization } from "../hooks/useLocalization";

export const AddNotePage = () => {
  const [noteTitle, setNoteTitle] = useInput("");
  const [noteBody, setNoteBody] = useState("");

  const navigate = useNavigate();
  const localizedText = useLocalization("addNotePage");

  const handleAddNote = async (notePayload) => {
    try {
      const { error } = await addNote(notePayload);

      if (!error) {
        navigate("/");
      }
    } catch (error) {
      throw new Error(`Error: ${error}`);
    }
  };

  return (
    <div>
      <h1 className="mx-8 md:mx-16 text-center font-bold text-3xl mt-5 text-green-700 ">
        {localizedText.header}
      </h1>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleAddNote({
            title: noteTitle,
            body: noteBody,
          });
        }}
      >
        <div className="mx-8 md:mx-16">
          <div className="my-5">
            <input
              className="w-full text-lg font-semibold px-6 py-4 rounded-xl text-slate-500 bg-slate-50 border-2 border-slate-300 placeholder-slate-400 focus:outline-none focus:border-slate-400 dark:bg-gray-600 dark:text-secondary"
              type="text"
              name="title"
              placeholder={localizedText.inputTitlePlaceholder}
              value={noteTitle}
              onChange={setNoteTitle}
              required
            />
          </div>

          <div>
            <textarea
              className="w-full text-lg px-6 min-h-[330px] py-4 rounded-xl text-slate-500 bg-slate-50 border-2 border-slate-300 placeholder-slate-400 focus:outline-none focus:border-slate-400 dark:bg-gray-600 dark:text-secondary"
              placeholder={localizedText.inputTextPlaceholder}
              value={noteBody}
              onChange={(event) => {
                setNoteBody(event.target.value);
              }}
            ></textarea>
          </div>
        </div>
        <div className="fixed right-0 bottom-0 z-50">
          <button className="p-3 mx-8 md:mx-16 my-6 rounded-full text-white bg-sky-400 hover:bg-sky-500 drop-shadow-lg">
            <FiCheck size={25} title={localizedText.save} />
          </button>
        </div>
      </form>
    </div>
  );
};
