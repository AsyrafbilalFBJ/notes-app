import React from "react";

export const useInput = (initialValue = "") => {
  const [inputValue, setInputValue] = React.useState(initialValue);

  const setValue = (event) => {
    setInputValue(event.target.value);
  };

  return [inputValue, setValue];
};
