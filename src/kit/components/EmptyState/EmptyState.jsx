"use client";
import React from "react";
import { Icon } from "../Icon/Icon.jsx";
export function EmptyState({
  title,
  children,
  action,
  icon = <Icon name="lucide:inbox" size={22} />,
}) {
  return (
    <section className="forma-empty">
      {icon && <span aria-hidden="true">{icon}</span>}
      <h3>{title}</h3>
      {children && <div>{children}</div>}
      {action}
    </section>
  );
}
