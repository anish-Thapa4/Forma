"use client";

import React from "react";

export function AppShell({ layout = "dashboard", navigation, children }) {
  return (
    <div className="shell forma-page">
      {layout !== "workspace" && navigation}
      <div className={layout}>
        {layout === "workspace" && navigation}
        {children}
      </div>
    </div>
  );
}
