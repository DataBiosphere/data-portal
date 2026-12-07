import { CXGDownloadCell } from "@/components/common/Table/components/Cell/components/CXGDownloadCell/cxgDownloadCell";
import { TrackerDownloadCell } from "@/components/common/Table/components/Cell/components/TrackerDownloadCell/trackerDownloadCell";
import type { DatasetAsset } from "@/types/network";
import { CXG_DATASET_FILE_TYPE } from "@/types/network";
import { DownloadIcon } from "@databiosphere/findable-ui/lib/contracts/cc/icons/DownloadIcon/downloadIcon";
import { render, screen } from "@testing-library/react";

const ASSET: DatasetAsset = {
  downloadURL: "https://example.org/dataset.h5ad",
  fileSize: 1024,
  fileType: CXG_DATASET_FILE_TYPE.H5AD,
};

/**
 * Renders findable-ui's DownloadIcon on its own, to compare a button's icon against.
 * @returns The icon's SVG markup.
 */
function renderDownloadIcon(): string {
  const { container, unmount } = render(<DownloadIcon />);
  const markup = (container.querySelector("svg") as SVGElement).outerHTML;
  unmount();
  return markup;
}

describe("CXGDownloadCell", () => {
  it("renders a download button with the download icon", () => {
    render(<CXGDownloadCell datasetAssets={[ASSET]} title="Lung atlas" />);
    const button = screen.getByRole("button", { name: "Download Lung atlas" });
    expect(button.querySelector("svg")?.outerHTML).toBe(renderDownloadIcon());
  });
});

describe("TrackerDownloadCell", () => {
  it("renders a download button with the download icon, disabled without a download URL", () => {
    render(
      <TrackerDownloadCell
        downloadUrl=""
        fileName="gut-v1-r1.h5ad"
        fileSize={1024}
        format=".h5ad"
        label="Gut atlas"
      />
    );
    const button = screen.getByRole("button", { name: "Download Gut atlas" });
    expect(button).toBeDisabled();
    expect(button.querySelector("svg")?.outerHTML).toBe(renderDownloadIcon());
  });
});
