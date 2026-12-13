import { DialogContentSection } from "@/components/common/Table/components/Actions/components/Dialog/components/DialogContent/components/DialogContentSection/dialogContentSection";
import { CXGDownloadRadio } from "@/components/common/Table/components/Cell/components/CXGDownloadCell/components/CXGDownloadDialogForm/components/CXGDownloadRadio/cxgDownloadRadio";
import { mergeAppTheme } from "@/theme/theme";
import type { DatasetAsset } from "@/types/network";
import { CXG_DATASET_FILE_TYPE } from "@/types/network";
import { ThemeProvider } from "@mui/material";
import { render, screen } from "@testing-library/react";
import { ReactNode } from "react";

const H5AD_ASSET: DatasetAsset = {
  downloadURL: "https://example.org/dataset.h5ad",
  fileSize: 1024,
  fileType: CXG_DATASET_FILE_TYPE.H5AD,
};
const RDS_ASSET: DatasetAsset = {
  downloadURL: "https://example.org/dataset.rds",
  fileSize: 1024,
  fileType: CXG_DATASET_FILE_TYPE.RDS,
};
// The app's theme renders `theme.spacing` as CSS variables.
const SPACING_1 = "var(--spacing)";
const SPACING_4 = "calc(4 * var(--spacing))";
const THEME = mergeAppTheme();

function renderInTheme(ui: ReactNode): void {
  render(<ThemeProvider theme={THEME}>{ui}</ThemeProvider>);
}

function renderRadio(datasetAssets: DatasetAsset[]): void {
  renderInTheme(
    <CXGDownloadRadio
      datasetAssets={datasetAssets}
      fileFormat={CXG_DATASET_FILE_TYPE.H5AD}
      onRadioChange={jest.fn()}
      title="Data format"
    />
  );
}

describe("DialogContentSection", () => {
  it("stacks the title above the content in a grid, spacing 1 apart", () => {
    renderInTheme(
      <DialogContentSection title="Atlas name">Lung atlas</DialogContentSection>
    );
    expect(screen.getByText("Atlas name").parentElement).toHaveStyle({
      display: "grid",
      gap: SPACING_1,
    });
  });
});

describe("CXGDownloadRadio", () => {
  it("spaces the title spacing 4 from the format radios when an RDS file exists", () => {
    renderRadio([H5AD_ASSET, RDS_ASSET]);
    expect(screen.getByText("Data format").parentElement).toHaveStyle({
      display: "grid",
      gap: SPACING_4,
    });
  });

  it("spaces the title spacing 1 from the format when only an H5AD file exists", () => {
    renderRadio([H5AD_ASSET]);
    expect(screen.getByText("Data format").parentElement).toHaveStyle({
      display: "grid",
      gap: SPACING_1,
    });
  });
});
