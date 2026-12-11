import type { ReactNode } from "react";

export function ShowNote({
  children,
  src,
  alt,
}: {
  children: ReactNode;
  src?: string;
  alt?: string;
}) {
  if (src) {
    return (
      <figure className="case-visual">
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${src}`} alt={alt ?? ""} />
        {alt && <figcaption className="muted small-note">{alt}</figcaption>}
      </figure>
    );
  }
  return <div className="visual-placeholder">Show: {children}</div>;
}
