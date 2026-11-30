import { SEARCH_CATEGORY } from "@/views/SearchView/common/constants";
import { getPaginationParams } from "@/views/SearchView/components/Pagination/hooks/UsePagination/utils";
import {
  getCategory,
  getRequestURL,
  getSearchIndex,
} from "@/views/SearchView/hooks/common/utils";
import { ReadonlyURLSearchParams } from "next/navigation";

function params(search: string): ReadonlyURLSearchParams {
  return new ReadonlyURLSearchParams(search);
}

describe("search params read through Next.js's ReadonlyURLSearchParams", () => {
  it("keeps the query and category when setting the pagination index", () => {
    expect(
      getPaginationParams(
        params("q=heart&category=guides&start=1"),
        11
      ).toString()
    ).toBe("q=heart&category=guides&start=11");
  });

  it("sets the pagination index when there are no search params", () => {
    expect(getPaginationParams(null, 21).toString()).toBe("start=21");
  });

  it("reads a valid category and rejects an unknown one", () => {
    expect(getCategory(params("q=heart&category=projects"))).toBe(
      SEARCH_CATEGORY.PROJECTS
    );
    expect(getCategory(params("q=heart&category=other"))).toBeNull();
  });

  it("clamps the search index to the range the search engine supports", () => {
    expect(getSearchIndex(params("start=31"))).toBe(31);
    expect(getSearchIndex(params("start=500"))).toBe(91);
    expect(getSearchIndex(params("start=0"))).toBe(1);
    expect(getSearchIndex(params("start=1.5"))).toBe(1);
    expect(getSearchIndex(params("start=abc"))).toBe(1);
    expect(getSearchIndex(null)).toBe(1);
  });

  it("builds the search engine request URL from the trimmed query and category", () => {
    expect(
      getRequestURL(
        "https://example.org",
        params("q=%20lung%20%20atlas%20&category=guides"),
        11
      )
    ).toBe(
      "https://example.org/customsearch/v1?cx=hca&q=lung+atlas+more%3Aguides&safe=active&start=11"
    );
  });

  it("builds no request URL without a query", () => {
    expect(
      getRequestURL("https://example.org", params("category=guides"), 1)
    ).toBeUndefined();
  });
});
