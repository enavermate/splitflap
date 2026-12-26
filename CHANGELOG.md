# Changelog

## [0.6.1](https://github.com/enavermate/splitflap/compare/v0.6.0...v0.6.1) — 2026-12-26

### Fixed

- A board made before its element is in the document waits and shows its text once it is there.
  It used to stay blank and garble the letters of every other board on the page until a reload

## [0.6.0](https://github.com/enavermate/splitflap/compare/v0.5.0...v0.6.0) — 2026-12-25

### Added

- `turnText(element, text, options)` and the React component `SplitflapText`: ordinary text with a
  board over it only while it changes, for pages with many words. The new text takes its room at once,
  so its neighbours never move, and every letter turns in its own place: nothing shifts
  when the turn starts or ends. It wraps like any text; a new text that takes several lines changes at once
- `startingText` (`starting-text`): the text the first show turns from, instead of an empty board
- `loadingWords` (`loading-words`) and `loadingWordMs` (`loading-word-ms`): your own words while
  loading, each turning into the next, and the pace of the loading words
- `maxTotalStagger` (`max-total-stagger`): a long change takes a shorter `stagger`, so it settles
  about as soon as a short one

### Changed

- `flip`, `scramble` and `uniform` cells take their new width while the letters turn; nothing moves
  sideways once they have stopped

### Fixed

- Loading words shorter than the text on the board show too, instead of the text standing still
- `reel` and `roll` keep the font's kerning, so a settled board is exactly as wide as its text
- React: `onTransitionStart` and `onTransitionEnd` take the board's events in TypeScript, no longer mixed
  with the browser's of the same name
- A board may be destroyed from its own `onTransitionEnd`, also when a newer text interrupted it

## [0.5.0] — 2026-10-05

### Added

- `<Splitflap>` for React (`@enavermate/splitflap/react`), `<split-flap>` for HTML, Vue, Svelte,
  Angular and every other framework (`@enavermate/splitflap/element`), and `SplitflapBoard`, the player itself
- Four transitions — `flip`, `reel`, `roll`, `scramble` — drawn on a canvas, interruptible mid-flight
- Two cell widths, `natural` and `uniform`, with a dense default for `flip` and `scramble`; tabular
  digits, per-script alphabets, loading words, an ellipsis (…) when narrower than the text
- Styled with CSS; the text stays in the DOM for screen readers and search; `prefers-reduced-motion`
- Plain text on a server and in jsdom
