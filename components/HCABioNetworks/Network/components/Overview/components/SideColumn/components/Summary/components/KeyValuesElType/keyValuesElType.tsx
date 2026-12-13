import { Box } from "@mui/material";
import { JSX, ReactNode } from "react";

export interface KeyValuesElTypeProps {
  children: ReactNode;
}

export const KeyValuesElType = ({
  children,
}: KeyValuesElTypeProps): JSX.Element => {
  return (
    <Box sx={{ display: "grid", gap: 4, gridTemplateColumns: "1fr 1fr" }}>
      {children}
    </Box>
  );
};
