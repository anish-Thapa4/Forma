"use client";

import React from "react";
import { Icon } from "../Icon/Icon.jsx";
import { Button } from "../Button/Button.jsx";

export function Dialog({ title, children, close, variant = "" }) {
  const ref = React.useRef();
  const [closing, setClosing] = React.useState(false);
  const dismiss = () => setClosing(true);
  React.useLayoutEffect(() => {
    const dialog = ref.current;
    if (!closing) {
      dialog.showModal();
      dialog
        .querySelector('[role="option"][aria-selected=true]')
        ?.focus({ preventScroll: true });
      return;
    }
    // Wait only for our own exit. A motion preference change may cancel it.
    const exit = dialog
      .getAnimations?.()
      .find((a) => a.animationName?.endsWith("-exit"));
    if (!exit) {
      dialog.close();
      return;
    }
    let current = true;
    const finish = () => {
      if (current) dialog.close();
    };
    exit.finished.then(finish, finish);
    return () => {
      current = false;
    };
  }, [closing]);
  return (
    <dialog
      className={"forma-dialog " + variant}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          dismiss();
      }}
      data-closing={closing}
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        e.stopPropagation();
        e.preventDefault();
        dismiss();
      }}
      onClose={(e) => {
        e.stopPropagation();
        close();
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2>{title}</h2>
        <Button variant="icon" aria-label="Close" onClick={dismiss}>
          <Icon name="lucide:x" size={17} />
        </Button>
      </div>
      {typeof children === "function" ? children(dismiss) : children}
    </dialog>
  );
}
