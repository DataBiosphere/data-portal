import {
  REQUIREMENT_LABEL,
  type RequirementLabel,
} from "@/viewModelBuilders/dataDictionaryMapper/types";
import { STATUS_CHIP_PROPS } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/constants";
import type { StatusChipColor } from "@databiosphere/findable-ui/lib/contracts/cc/StatusChip/types";
import type { StackProps } from "@mui/material";

export const STACK_PROPS: StackProps = {
  alignItems: "flex-start",
  direction: "row",
  flexWrap: "wrap",
  spacing: 2,
  useFlexGap: true,
};

export const REQUIREMENT_LABEL_COLOR: Record<
  RequirementLabel,
  StatusChipColor
> = {
  [REQUIREMENT_LABEL.RECOMMENDED]: STATUS_CHIP_PROPS.COLOR.DEFAULT,
  [REQUIREMENT_LABEL.REQUIRED]: STATUS_CHIP_PROPS.COLOR.ERROR,
  [REQUIREMENT_LABEL.STRONGLY_RECOMMENDED]: STATUS_CHIP_PROPS.COLOR.WARNING,
};
