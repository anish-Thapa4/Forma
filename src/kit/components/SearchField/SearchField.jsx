"use client";
import React, { useRef } from "react";
import { Icon } from "../Icon/Icon.jsx";
import { Action } from "../Action/Action.jsx";

export function SearchField({
  label,
  value,
  onChange,
  className = "",
  placeholder = label,
  ref,
  ...props
}) {
  const input = useRef(null);
  React.useImperativeHandle(ref, () => input.current, []);
  return (
    <div className={"forma-search " + className}>
      <Icon name="lucide:search" size={17} />
      <input
        inputMode="search"
        {...props}
        ref={input}
        type={props.role === "combobox" ? "text" : "search"}
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      {value && !props.disabled && !props.readOnly && (
        <Action
          className="forma-search-clear"
          aria-label={"Clear " + label.toLowerCase()}
          tooltip="Clear query"
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
        >
          <Icon name="lucide:x" size={15} />
        </Action>
      )}
    </div>
  );
}
