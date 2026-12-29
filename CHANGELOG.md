# Changelog

## [0.7.1](https://github.com/enavermate/splitflap/compare/v0.7.0...v0.7.1) — 2026-12-29

### Fixed

- Random loading words turn without a pause: they stood still for a moment at the end of every eighth
  word, and after that the real text could land from a letter that was not on screen

## [0.7.0](https://github.com/enavermate/splitflap/compare/v0.6.1...v0.7.0) — 2026-12-26

### Added

- `text-transform`: the board draws its letters in the case your CSS asks for, by the rules of the
  browser and the language of the page, and so do `turnText` and `SplitflapText`. The starting text and
  the loading words follow it too. Events, screen readers and copying keep the text you gave. A page
  that already sets `text-transform` around a board will now see it applied

### Fixed

- A board inside a scaled element, or in a dialog that opens with a zoom, shows its whole text; it
  used to stay cut with "…". `turnText` and `SplitflapText` turn at the right size there too
- A line of a thousand letters no longer freezes the page
- `padding` on the board's element moves the letters in, as it does with ordinary text
- After a browser zoom, or on a screen of another density, the letters are sharp again
- A font or a width that changed while the board was hidden counts once it is shown
- A new text given from `onTransitionEnd` of an interrupted turn is the one the board turns to
- A new font, colour or width no longer reports a transition; a turn it cuts short reports its end
- `turnText` and `SplitflapText` hold a Latin word at the right edge on a right-to-left page
- A misspelt `transition` or `stagger-order` falls back to the default instead of leaving no text
- `font-variant-numeric: tabular-nums` and `font-feature-settings` in the CSS count for every letter:
  with Inter, whose hyphen widens too, «2026-12-26» stands as it does in the text beside it
- `font-size: 0` no longer throws, and `destroy()` leaves the last text even when it is empty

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
