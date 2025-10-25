import { useContext } from "react";
import { LocalizationContext } from "../contexts/LocaleContext";
import { datas } from "../utils/datas";

export const useLocalization = (sectionKey) => {
  const { selectedLocale } = useContext(LocalizationContext);

  const localizedText = datas[`${sectionKey}`][selectedLocale];

  return localizedText;
};
