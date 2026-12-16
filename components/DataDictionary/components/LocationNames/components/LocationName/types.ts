import type { Attribute } from "@/viewModelBuilders/dataDictionaryMapper/types";
import type { Row, Table } from "@tanstack/react-table";

export interface LocationNameProps {
  name: string;
  row: Row<Attribute>;
  table: Table<Attribute>;
}
