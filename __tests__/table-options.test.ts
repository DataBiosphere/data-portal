import { DATA_DICTIONARY_FEATURES } from "@/viewModelBuilders/dataDictionaryMapper/tableFeatures";
import {
  CELL_ANNOTATION_TABLE_OPTIONS,
  TIER_1_TABLE_OPTIONS,
  TIER_2_TABLE_OPTIONS,
} from "@/viewModelBuilders/dataDictionaryMapper/tableOptions";

// The column definitions import findable-ui's Markdown cell, whose ESM-only dependencies Jest cannot load.
jest.mock("@/viewModelBuilders/dataDictionaryMapper/columnDefs", () => ({
  CELL_ANNOTATION_COLUMN_DEFS: [],
  TIER_1_COLUMN_DEFS: [],
  TIER_2_COLUMN_DEFS: [],
}));

describe("data dictionary table options", () => {
  it.each([
    ["Cell Annotation", CELL_ANNOTATION_TABLE_OPTIONS],
    ["Tier 1", TIER_1_TABLE_OPTIONS],
    ["Tier 2", TIER_2_TABLE_OPTIONS],
  ])(
    "sets %s's table features, so one field's panel is open at a time",
    (_name, options) => {
      expect(options._features).toBe(DATA_DICTIONARY_FEATURES);
    }
  );
});
