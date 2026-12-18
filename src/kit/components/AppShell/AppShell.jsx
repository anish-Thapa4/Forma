"use client";

import React from "react";

export function AppShell({ layout = "dashboard", navigation, children }) {
  return (
    <div className="shell forma-page">
      {!["workspace", "reader"].includes(layout) && navigation}
      <div className={layout}>
        {["workspace", "reader"].includes(layout) && navigation}
        {children}
      </div>
    </div>
  );
}
