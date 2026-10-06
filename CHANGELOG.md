# Changelog

## [0.5.0] — 2026-10-05

### Added

- `<Splitflap>` for React (`@enavermate/splitflap/react`), `<split-flap>` for HTML, Vue, Svelte,
  Angular and every other framework (`@enavermate/splitflap/element`), and `SplitflapBoard`, the player itself
- Four transitions — `flip`, `reel`, `roll`, `scramble` — drawn on a canvas, interruptible mid-flight
- Two cell widths, `natural` and `uniform`, with a dense default for `flip` and `scramble`; tabular
  digits, per-script alphabets, loading words, an ellipsis (…) when narrower than the text
- Styled with CSS; the text stays in the DOM for screen readers and search; `prefers-reduced-motion`
- Plain text on a server and in jsdom
