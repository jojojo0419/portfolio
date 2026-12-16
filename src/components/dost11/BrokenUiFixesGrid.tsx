type UiFixCase = {
  title: string;
  scope: string;
  summary: string;
  beforeLabel: string;
  afterLabel: string;
  renderBefore: () => React.ReactNode;
  renderAfter: () => React.ReactNode;
};

const CASES: UiFixCase[] = [
  {
    title: "Buttons that couldn't agree",
    scope: "Shared buttons",
    summary: "Old custom styles were fighting daisyUI. Removed them, and swapped 10 duplicate SVGs for one icon set.",
    beforeLabel: "Before · three buttons, three heights",
    afterLabel: "After · one size (32px), one icon set",
    renderBefore: () => (
      <div className="fix-stage">
        <div className="fix-btn-row">
          <span className="fix-btn-old-primary">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M8 2v8M4 6l4 4 4-4M2 13h12" />
            </svg>
            Export
          </span>
          <span className="fix-btn-old-outline">Edit</span>
          <span className="fix-icon-old" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 4h10M6 4V2.5h4V4M5 4v9h6V4" />
            </svg>
          </span>
        </div>
      </div>
    ),
    renderAfter: () => (
      <div className="fix-stage">
        <div className="fix-btn-row">
          <span className="fix-btn-new-primary">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" x2="12" y1="15" y2="3" />
            </svg>
            Export
          </span>
          <span className="fix-btn-new-outline">Edit</span>
          <span className="fix-icon-new" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
            </svg>
          </span>
        </div>
      </div>
    ),
  },
  {
    title: "Two focus rings at once",
    scope: "Search field",
    summary: "The input and its wrapper both lit up on focus. Now only the wrapper does.",
    beforeLabel: "Before · a ring inside a ring",
    afterLabel: "After · one clean ring",
    renderBefore: () => (
      <div className="fix-stage">
        <div className="fix-search-old">
          <span className="fix-search-inner-old">Search transcripts…</span>
        </div>
      </div>
    ),
    renderAfter: () => (
      <div className="fix-stage">
        <div className="fix-search-new">
          <span>Search transcripts…</span>
          <kbd>⌘K</kbd>
        </div>
      </div>
    ),
  },
  {
    title: "A close button you had to aim for",
    scope: "Shared modal",
    summary: "A 16px icon with no hover state, sitting on a double shadow. Now it's a 32px target on one clean surface.",
    beforeLabel: "Before · 16px target, no feedback",
    afterLabel: "After · 32px target with hover",
    renderBefore: () => (
      <div className="fix-stage">
        <div className="fix-modal-old">
          <div className="fix-modal-inner-old">
            <span className="fix-modal-x-old" aria-hidden="true">
              ✕
            </span>
            <b>Delete clip?</b>
            <span>This removes the video from your team workspace.</span>
          </div>
        </div>
      </div>
    ),
    renderAfter: () => (
      <div className="fix-stage">
        <div className="fix-modal-new">
          <span className="fix-modal-x-new" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </span>
          <b>Delete clip?</b>
          <span>This removes the video from your team workspace.</span>
        </div>
      </div>
    ),
  },
  {
    title: "Hard-to-read errors, mixed-up tabs",
    scope: "Colour tokens",
    summary: "Dark text on bright red, and active tabs in the wrong colour. Fixed both at the token level, so every screen gets it.",
    beforeLabel: "Before · dark on red, off-brand tab",
    afterLabel: "After · readable error, primary tab",
    renderBefore: () => (
      <div className="fix-stage">
        <div className="fix-status-row">
          <span className="fix-seg-old">
            <b className="is-on">Script</b>
            <b>Clips</b>
          </span>
          <span className="fix-err-old">Upload failed</span>
        </div>
      </div>
    ),
    renderAfter: () => (
      <div className="fix-stage">
        <div className="fix-status-row">
          <span className="fix-seg-new">
            <b className="is-on">Script</b>
            <b>Clips</b>
          </span>
          <span className="fix-err-new">Upload failed</span>
        </div>
      </div>
    ),
  },
];

export function BrokenUiFixesGrid() {
  return (
    <div className="fix-list">
      {CASES.map(item => (
        <article className="fix-case" key={item.title}>
          <header className="fix-head">
            <div className="fix-title">
              <b>{item.title}</b>
              <code>{item.scope}</code>
            </div>
            <p className="fix-desc">{item.summary}</p>
          </header>

          <div className="fix-pair">
            <figure className="fix-fig is-before">
              {item.renderBefore()}
              <figcaption>{item.beforeLabel}</figcaption>
            </figure>

            <figure className="fix-fig is-after">
              {item.renderAfter()}
              <figcaption>{item.afterLabel}</figcaption>
            </figure>
          </div>
        </article>
      ))}
    </div>
  );
}
