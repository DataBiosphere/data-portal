import config from "@/site-config/data-portal/dev/config";
import { buildDataDictionary } from "@/viewModelBuilders/dataDictionaryMapper/dataDictionaryMapper";
import type { DataDictionary } from "@databiosphere/findable-ui/lib/common/entities";
import tier1 from "hca-metadata-schema/tier_1_data_dictionary.json";
import tier2 from "hca-metadata-schema/tier_2_data_dictionary.json";

// MarkdownCell loads ESM-only markdown packages that Jest can't require; the config only references it.
jest.mock(
  "@databiosphere/findable-ui/lib/components/Table/components/TableCell/components/MarkdownCell/markdownCell",
  () => ({ MarkdownCell: (): null => null })
);

function dictionaryAt(path: string): DataDictionary {
  const entry = config.dataDictionaries?.find((d) => d.path === path);
  if (!entry) throw new Error(`No data dictionary at ${path}`);
  return entry.dataDictionary;
}

describe("data dictionary config", () => {
  it("builds the Tier 1 page from the hca-metadata-schema package", () => {
    expect(dictionaryAt("tier-1")).toEqual(
      buildDataDictionary(tier1 as unknown as DataDictionary)
    );
  });

  it("builds the Tier 2 page from the hca-metadata-schema package", () => {
    expect(dictionaryAt("tier-2")).toEqual(
      buildDataDictionary(tier2 as unknown as DataDictionary)
    );
  });
});
