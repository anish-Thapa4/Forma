"use client";
import React from "react";
import { Icon as Iconify } from "@iconify/react/offline";
import icons from "./icons.json";

export function Icon({
  name,
  size = 20,
  label,
  filled = false,
  className = "",
  color = "currentColor",
}) {
  if (!Object.hasOwn(icons, name)) return null;
  return (
    <Iconify
      icon={icons[name]}
      className={["forma-icon", filled && "forma-icon-filled", className]
        .filter(Boolean)
        .join(" ")}
      width={size}
      height={size}
      color={color}
      role={label ? "img" : undefined}
      aria-hidden={!label}
      aria-label={label}
    />
  );
}
