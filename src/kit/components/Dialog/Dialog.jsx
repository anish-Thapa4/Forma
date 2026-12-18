"use client";

import React from "react";
import { Icon } from "../Icon/Icon.jsx";
import { Button } from "../Button/Button.jsx";

export function Dialog({ title, children, close, variant = "" }) {
  const ref = React.useRef();
  const drag = React.useRef(null);
  function finishDrag(event) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    const distance = event.clientY - start.y;
    ref.current.style.removeProperty("translate");
    if (
      event.type === "pointerup" &&
      distance > Math.min(100, ref.current.offsetHeight * 0.28)
    )
      dismiss();
  }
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
      <div
        className="forma-dialog-title flex items-center justify-between mb-4"
        onPointerDown={(e) => {
          if (
            !e.isPrimary ||
            e.button !== 0 ||
            e.target.closest("button") ||
            !matchMedia("(width < 800px)").matches
          )
            return;
          drag.current = { id: e.pointerId, y: e.clientY };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current?.id === e.pointerId)
            ref.current.style.translate =
              "0 " + Math.max(0, e.clientY - drag.current.y) + "px";
        }}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
      >
        <h2>{title}</h2>
        <Button variant="icon" aria-label="Close" onClick={dismiss}>
          <Icon name="lucide:x" size={17} />
        </Button>
      </div>
      {typeof children === "function" ? children(dismiss) : children}
    </dialog>
  );
}
