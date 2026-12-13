import { TYPOGRAPHY_PROPS } from "@databiosphere/findable-ui/lib/styles/common/mui/typography";
import { Box, Typography } from "@mui/material";
import { JSX, ReactNode } from "react";

export interface DialogContentSectionProps {
  children: ReactNode;
  title: string;
}

export const DialogContentSection = ({
  children,
  title,
}: DialogContentSectionProps): JSX.Element => {
  return (
    <Box sx={{ display: "grid", gap: 1 }}>
      <Typography variant={TYPOGRAPHY_PROPS.VARIANT.BODY_LARGE_500}>
        {title}
      </Typography>
      <Typography
        component="div"
        gutterBottom={false}
        variant={TYPOGRAPHY_PROPS.VARIANT.BODY_400_2_LINES}
      >
        {children}
      </Typography>
    </Box>
  );
};
