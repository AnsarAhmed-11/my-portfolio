"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react";

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4 text-gold" />,
        info: <InfoIcon className="size-4 text-gold-light" />,
        warning: <TriangleAlertIcon className="size-4 text-amber-400" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Loader2Icon className="size-4 animate-spin text-gold" />,
      }}
      style={
        {
          "--normal-bg": "#151517",
          "--normal-text": "#f3efe8",
          "--normal-border": "#3a3630",
          "--success-bg": "#161511",
          "--success-text": "#f3efe8",
          "--success-border": "rgba(212, 175, 106, 0.45)",
          "--error-bg": "#1b1213",
          "--error-text": "#f5d7d7",
          "--error-border": "rgba(217, 92, 92, 0.45)",
          "--border-radius": "0.5rem",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast font-sans shadow-2xl",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
