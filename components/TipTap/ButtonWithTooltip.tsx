import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import React, { ReactElement } from "react";

interface ButtonWithTooltipProps {
  tooltipKey: string;
  children: ReactElement;
  text: string;
}
export default function ButtonWithTooltip({
  tooltipKey,
  children,
  text,
}: ButtonWithTooltipProps) {
  return (
    <Tooltip key={tooltipKey}>
      <TooltipTrigger render={children} />
      <TooltipContent side="bottom" sideOffset={16}>
        <p>{text}</p>
      </TooltipContent>
    </Tooltip>
  );
}
