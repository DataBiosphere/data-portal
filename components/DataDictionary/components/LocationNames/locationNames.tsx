import { buildLocationName } from "@/components/DataDictionary/components/TableCell/components/FieldCell/utils";
import { JSX } from "react";
import { LocationName } from "./components/LocationName/locationName";
import type { LocationNamesProps } from "./types";

export const LocationNames = ({
  row,
  table,
}: LocationNamesProps): JSX.Element => {
  return (
    <>
      {buildLocationName(row).map((name) => (
        <LocationName key={name} name={name} row={row} table={table} />
      ))}
    </>
  );
};
