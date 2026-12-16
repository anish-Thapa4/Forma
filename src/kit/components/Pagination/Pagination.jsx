"use client";

import React from "react";
import { Button } from "../Button/Button.jsx";

export function Pagination({ page, total, onChange }) {
  return (
    <nav aria-label="Pagination" className="forma-pagination">
      <Button disabled={page <= 1} onClick={() => onChange(page - 1)}>
        Previous
      </Button>
      <span aria-live="polite">
        {page} / {total}
      </span>
      <Button disabled={page >= total} onClick={() => onChange(page + 1)}>
        Next
      </Button>
    </nav>
  );
}
