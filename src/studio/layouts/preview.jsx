import React from "react";
export function PreviewHeader({ name, icon, children }) {
  return (
    <div className="preview-head row between wrap">
      <h2 className="app-name">
        <span className="drive-mark">{icon}</span>
        {name}
      </h2>
      <div className="row wrap">{children}</div>
    </div>
  );
}
