import React from "react";

// The curved tab of a paper folder. Colours come from the .folder / .paper-tab classes in styles.css.
const End = () => (
  <svg viewBox="0 0 26 60" preserveAspectRatio="none" aria-hidden="true">
    <path className="face" d="M0 60C11 60 9 .5 24 .5H26V60Z" />
    <path className="rim" d="M0 59.5C11 59.5 9 .5 24 .5H26" vectorEffect="non-scaling-stroke" />
  </svg>
);

export default function FolderTab({ children }: { children: React.ReactNode }) {
  return (
    <div className="tab">
      <End />
      <div>{children}</div>
      <End />
    </div>
  );
}
