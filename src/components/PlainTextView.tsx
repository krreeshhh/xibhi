"use client";

import React from "react";
import { LLMS_TEXT } from "@/data/projects";

export function PlainTextView() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 font-mono text-sm leading-relaxed">
      <pre className="text-foreground whitespace-pre-wrap break-words">
        {LLMS_TEXT}
      </pre>
    </main>
  );
}
