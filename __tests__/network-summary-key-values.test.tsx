import { KeyValuesElType } from "@/components/HCABioNetworks/Network/components/Overview/components/SideColumn/components/Summary/components/KeyValuesElType/keyValuesElType";
import { mergeAppTheme } from "@/theme/theme";
import { ThemeProvider } from "@mui/material";
import { render, screen } from "@testing-library/react";

// The app's theme renders `theme.spacing` as CSS variables.
const SPACING_4 = "calc(4 * var(--spacing))";
const THEME = mergeAppTheme();

describe("KeyValuesElType", () => {
  it("lays the network summary rows out in two equal columns, spacing 4 apart", () => {
    render(
      <ThemeProvider theme={THEME}>
        <KeyValuesElType>
          <div>Atlases</div>
          <div>Diseases</div>
        </KeyValuesElType>
      </ThemeProvider>
    );
    const grid = screen.getByText("Atlases").parentElement;
    expect(grid).toHaveStyle({ display: "grid", gap: SPACING_4 });
    expect(grid).toHaveStyle("grid-template-columns: 1fr 1fr");
  });
});
