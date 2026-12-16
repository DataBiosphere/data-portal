import { buildRequired } from "@/components/DataDictionary/components/TableCell/components/FieldCell/utils";
import { StyledVisuallyHidden } from "@databiosphere/findable-ui/lib/components/common/VisuallyHidden/visuallyHidden.styles";
import { StatusChip } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/statusChip";
import { PALETTE } from "@databiosphere/findable-ui/lib/styles/common/constants/palette";
import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Tooltip, Typography } from "@mui/material";
import { JSX } from "react";
import type { RequirementChipProps } from "./types";

export const RequirementChip = ({ row }: RequirementChipProps): JSX.Element => {
  const required = buildRequired(row);
  if (!required.tooltip) return <StatusChip {...required.chip} />;
  return (
    <Tooltip
      arrow
      title={
        <>
          <Typography
            component="div"
            variant={TYPOGRAPHY_PROPS.VARIANT.BODY_SMALL_500}
          >
            {required.tooltip.title}
          </Typography>
          <Typography component="div" sx={{ color: PALETTE.SMOKE_DARK }}>
            {required.tooltip.description}
          </Typography>
        </>
      }
    >
      <StatusChip
        {...required.chip}
        label={
          <>
            {required.chip.label}
            {/* Screen readers announce the scope even when the tooltip is not open. */}
            <StyledVisuallyHidden>
              {`: ${required.tooltip.title}: ${required.tooltip.description}`}
            </StyledVisuallyHidden>
          </>
        }
      />
    </Tooltip>
  );
};
