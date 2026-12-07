import { PublicationDetail } from "@/components/HCABioNetworks/Network/components/Publications/components/MainColumn/components/PublicationDetail/publicationDetail";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { fireEvent, render, screen } from "@testing-library/react";

const LINKS = [
  { label: "Single nucleus RNAseq", url: "https://example.org/rnaseq" },
  { label: "Isolation of Nuclei", url: "https://example.org/nuclei" },
];

describe("PublicationDetail", () => {
  it("renders several links as a count tag whose tooltip lists them", async () => {
    render(
      <PublicationDetail
        label="Protocols"
        links={LINKS}
        nTagLabel="protocols"
      />
    );
    const label = screen.getByText("2 protocols");
    const tag = label.closest(".MuiChip-root");
    expect(tag).toHaveStyle({
      backgroundColor: PALETTE.SMOKE_MAIN,
      boxShadow: `0 0 0 2px ${PALETTE.COMMON_WHITE}`,
    });
    // A tab stop, so keyboard users can open the tooltip and read the link names;
    // #3486 makes the links themselves reachable by keyboard.
    expect(tag).toHaveAttribute("tabindex", "0");
    fireEvent.mouseOver(label);
    const tooltip = await screen.findByRole("tooltip");
    expect(tooltip).toHaveTextContent("Single nucleus RNAseq");
    expect(tooltip).toHaveTextContent("Isolation of Nuclei");
    // The open tooltip describes the tag rather than naming it, so the tag keeps "2 protocols" as its name.
    expect(tag).toHaveAttribute("aria-describedby", tooltip.id);
    expect(tag).not.toHaveAttribute("aria-labelledby");
  });

  it("renders a single link as the link, with no count tag", () => {
    const { container } = render(
      <PublicationDetail
        label="Protocols"
        links={LINKS.slice(0, 1)}
        nTagLabel="protocols"
      />
    );
    expect(
      screen.getByRole("link", { name: "Single nucleus RNAseq" })
    ).toBeInTheDocument();
    expect(container.querySelector(".MuiChip-root")).toBeNull();
  });
});
