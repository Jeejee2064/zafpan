import { Fragment } from "react";

/** Renders text where *words* become emphasised (italic accent). */
export function Rich({ text, em = "italic text-sand" }: { text: string; em?: string }) {
  return (
    <>
      {text.split("*").map((part, i) =>
        i % 2 ? <em key={i} className={`${em}`}>{part}</em> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}
