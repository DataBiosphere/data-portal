import { DataDictionaryViewProps } from "@databiosphere/findable-ui/lib/views/DataDictionaryView/types";
import { JSX } from "react";
import { DATA_DICTIONARY_VIEW_CLASS_NAME } from "./constants";
import { StyledDataDictionaryView } from "./dataDictionaryView.styles";
import { useRepositionPoppers } from "./hooks/UseRepositionPoppers/hook";

export const DataDictionaryView = (
  props: DataDictionaryViewProps
): JSX.Element => {
  useRepositionPoppers();
  return (
    <StyledDataDictionaryView
      {...props}
      className={DATA_DICTIONARY_VIEW_CLASS_NAME}
    />
  );
};
