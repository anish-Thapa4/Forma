"use client";

import React from "react";
import { Action } from "../Action/Action.jsx";

export function Button({ variant = "", ...props }) {
  return <Action className={"btn forma-press " + variant} {...props} />;
}
