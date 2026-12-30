import type { ReactElement, ReactNode } from "react";

import { cn } from "@/lib/utils";

interface DeviceFrameProps {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
  tall?: boolean;
  home?: boolean;
  time?: string;
}

export function DeviceFrame({
  children,
  className,
  screenClassName,
  tall = false,
  home = false,
  time = "9:41",
}: DeviceFrameProps): ReactElement {
  return (
    <div className={cn("device-frame", className)}>
      <div className="device-status" aria-hidden="true">
        <span>{time}</span>
        <span className="device-status-dots">
          <span />
          <span />
          <span />
        </span>
      </div>
      <div
        className={cn(
          "device-screen",
          tall && "device-screen--tall",
          home && "home-screen",
          screenClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
