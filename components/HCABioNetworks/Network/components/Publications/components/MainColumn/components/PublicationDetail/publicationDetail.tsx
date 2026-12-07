import {
  Link,
  LinkProps,
} from "@databiosphere/findable-ui/lib/components/Links/components/Link/link";
import { NTagChip } from "@databiosphere/findable-ui/lib/contracts/cc/NTagChip/nTagChip";
import { Tooltip } from "@mui/material";
import { JSX } from "react";
import { Links } from "./publicationDetail.styles";

export interface PublicationDetailProps {
  label: string;
  links: Pick<LinkProps, "label" | "url">[];
  nTagLabel: string;
}

export const PublicationDetail = ({
  label,
  links,
  nTagLabel,
}: PublicationDetailProps): JSX.Element => {
  const showNTag = links.length > 1;
  return (
    <>
      <span>{label}:</span>
      <span>
        {showNTag ? (
          <Tooltip
            describeChild
            disableInteractive={false}
            placement="top"
            title={
              <Links>
                {links.map((link, i) => (
                  <Link key={i} color="inherit" {...link} />
                ))}
              </Links>
            }
          >
            <NTagChip label={`${links.length} ${nTagLabel}`} tabIndex={0} />
          </Tooltip>
        ) : (
          <Link label={links[0].label} url={links[0].url} />
        )}
      </span>
    </>
  );
};
