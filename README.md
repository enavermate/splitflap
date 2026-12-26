<div align="center">

<img src=".github/assets/logo.png" width="128" height="128" alt="" />

# splitflap

**Split-flap departure-board text for the web — every letter rolls, flips or flickers into place. A `<split-flap>` element for HTML, Vue, Svelte and Angular, a React component and a framework-free player**

[![npm](https://img.shields.io/npm/v/@enavermate/splitflap.svg)](https://www.npmjs.com/package/@enavermate/splitflap)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@enavermate/splitflap)](https://bundlephobia.com/package/@enavermate/splitflap)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[**Live demo**](https://enavermate.github.io/splitflap/)

</div>

<p align="center"><img src=".github/assets/hero.svg" width="880" alt="A departures board with cities in their own scripts, the four transitions, numbers, emoji, cell widths and all four directions, all moving at once" /><br /><sub>Emoji: <a href="https://github.com/jdecked/twemoji">Twemoji</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC-BY 4.0</a></sub></p>

## ✅ Works with

| Framework        | Checked with            | How                                     |
| ---------------- | ----------------------- | --------------------------------------- |
| ✅ HTML          | any page, no build step | `<split-flap>`                          |
| ✅ React         | 18 and 19               | `<Splitflap>`                           |
| ✅ Next.js       | 16, App Router          | `<Splitflap>`, plain text on the server |
| ✅ Vue           | 3.5                     | `<split-flap>`                          |
| ✅ Svelte        | 5                       | `<split-flap>`                          |
| ✅ Angular       | 22                      | `<split-flap>`                          |
| ✅ Anything else | —                       | `SplitflapBoard` on any element         |

| ✅ Chrome | ✅ Firefox | ✅ Safari | ✅ Safari on iPhone |
| :-------: | :--------: | :-------: | :-----------------: |

```tsx
import { Splitflap } from '@enavermate/splitflap/react';

<Splitflap text={gate} transition="flip" />;
```

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@enavermate/splitflap@0/dist/element.js"
></script>
<split-flap text="GATE A3" transition="flip"></split-flap>
```

## ✨ Features

- 🎰 **Four transitions** — `flip`, `reel`, `roll` and `scramble`, for words and for numbers
- 🔤 **Any text, any script** — Latin, Cyrillic, Greek, Armenian, Georgian, the Indic and Southeast
  Asian scripts, the kana and many numeral systems roll through their own alphabets; any other
  character still changes, in one step. Flags, emoji and Indic syllables stay whole in one cell
- 📏 **Cells that keep still** — tabular digits by default, and two cell widths: text-like `natural`
  and `uniform`, a station board's fixed cells
- 🎨 **Styled like text** — font, size, weight, colour, letter spacing and case come from your CSS
- 🔁 **Interruptible** — a new text mid-flight continues from where every cell is, without a jump
- ⏳ **Loading built in** — random words spin while data loads, or your own turn one into another, then
  the real text lands
- 📝 **Plain text that turns** — `turnText` and `SplitflapText` keep ordinary text, with a board over it
  only while it changes, for screens where any of many words may
- ♿ **Accessible** — the text stays in the DOM for screen readers, search and copying; the canvas is
  hidden from them, and `prefers-reduced-motion` shows changes at once
- 🖥️ **Server rendering** — renders as plain text on the server and in jsdom, then animates once
  mounted: the Next.js App Router and an app's tests need nothing extra
- 🧩 **Every framework** — React, a custom element for Vue, Svelte, Angular and plain HTML, and the
  player itself for anything else. No dependencies

## 📦 Installation

```sh
npm install @enavermate/splitflap
```

| Import                          | What it gives you                             |
| ------------------------------- | --------------------------------------------- |
| `@enavermate/splitflap/react`   | `<Splitflap>` for React 18 and 19             |
| `@enavermate/splitflap/element` | defines `<split-flap>`                        |
| `@enavermate/splitflap`         | `SplitflapBoard` (the player) and the planner |
| `@enavermate/splitflap/planner` | the planner alone, no DOM                     |

Current Chrome, Firefox and Safari, on desktop and on iPhone: every release plays its demo in Chrome,
Firefox and Safari's engine at desktop and iPhone sizes.

## 🚀 Quick start

**React**

```tsx
import { Splitflap } from '@enavermate/splitflap/react';

function Gate({ status }: { status: string }) {
  return (
    <Splitflap
      text={status}
      transition="flip"
      cellWidth="uniform"
      style={{ font: '700 32px ui-monospace, monospace', color: '#f2c230' }}
    />
  );
}
```

A new `text` turns in from the one on screen. The component is a client component (`'use client'`)
and renders a `<span>`: pass `className`, `style`, `id` and other span attributes as usual.

**HTML** — no build step: the element straight from a CDN

```html
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/@enavermate/splitflap@0/dist/element.js"
></script>

<split-flap class="gate" transition="flip">GATE A3</split-flap>
```

With a bundler, `import '@enavermate/splitflap/element'` once anywhere does the same.

Change the `text` attribute (or the `text` property) and the board turns to it. Without a `text`
attribute the element's own text is the board's.

**Vue** — tell the compiler `split-flap` is a custom element:

```js
// vite.config.js
vue({
  template: {
    compilerOptions: { isCustomElement: (tag) => tag === 'split-flap' },
  },
});
```

```vue
<script setup>
import { ref } from 'vue';
import '@enavermate/splitflap/element';
const gate = ref('GATE A3');
</script>

<template><split-flap :text="gate" transition="flip"></split-flap></template>
```

**Svelte**

```svelte
<script>
  import '@enavermate/splitflap/element';
  let gate = $state('GATE A3');
</script>

<split-flap text={gate} transition="flip"></split-flap>
```

**Angular** — allow custom elements in the component:

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA, signal } from '@angular/core';
import '@enavermate/splitflap/element';

@Component({
  selector: 'app-gate',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<split-flap [attr.text]="gate()" transition="flip"></split-flap>`,
})
export class Gate {
  gate = signal('GATE A3');
}
```

**Anything else**

```ts
import { SplitflapBoard } from '@enavermate/splitflap';

const board = new SplitflapBoard(document.getElementById('gate')!, {
  text: 'MADRID',
});
board.update({ text: 'LISBOA', transition: 'roll' });
```

## 🎚️ From minimal to full

The same board three times: the least it needs, what an app usually sets, and every setting at once.

**Minimal**

```tsx
<Splitflap text={level} />
```

**Everyday** — a level from A1 to C2 that never moves sideways and does not animate when the page opens

```tsx
<Splitflap
  text={level}
  transition="reel"
  cellWidth="uniform"
  duration={500}
  stagger={30}
  animateOnMount={false}
  className="level"
/>
```

**Full** — `flip` and `scramble` take no `direction`

```tsx
<Splitflap
  text={level}
  // How a letter changes
  transition="reel" // 'reel' | 'roll' | 'flip' | 'scramble'
  direction="auto" // 'random' | 'auto' | 'up' | 'down'
  cellWidth="uniform" // 'natural' | 'uniform'
  alphabet="latin"
  tabularDigits
  // How long it takes
  duration={650}
  stagger={40}
  maxTotalStagger={400}
  staggerOrder="ltr" // 'ltr' | 'rtl' | 'random'
  seed={7}
  // The first show, and a reused list row
  startingText="A1"
  contentKey={user.id}
  // While the text is not known yet
  loading={isLoading}
  loadingWords={['A1', 'B1', 'C1']} // or loadingLength={2} for random words
  loadingWordMs={1200}
  reduceMotion="system" // 'system' | 'always' | 'never'
  className="level"
  onTransitionStart={({ text }) => console.log('started', text)}
  onTransitionEnd={({ text, interrupted }) => console.log(text, interrupted)}
/>
```

`<split-flap>` takes the same settings as attributes, and `SplitflapBoard` as options: see [API](#️-api).

## 🎞️ Transitions

| `transition`       | What every changed letter does                                                              |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `reel` _(default)_ | Spins through the alphabet between the old letter and the new one, like a slot machine reel |
| `roll`             | Rolls straight from the old letter to the new one, in one step                              |
| `flip`             | Flips over in halves, like a departure board                                                |
| `scramble`         | Flickers through random letters of its own script, then locks                               |

`flip` paints its flaps solid so the half they cover never shows through. The board takes their
colour from the first opaque background around it; pass `surfaceColor` when the background is an
image or a gradient. `reel` and `roll` take a `direction`: `random` (default — every other cell from
above), `auto` (each cell the way its letter lies in the alphabet), `up`, `down`.

## 📏 Cell width

| `cellWidth` | Behaviour                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------- |
| `natural`   | A cell moves from the old glyph's width to the new one's, as text reflows. `reel` and `roll` only |
| `uniform`   | Every cell as wide as the alphabet's widest letter, each glyph centred — a station board          |

Without one, `reel` and `roll` reflow like text, and `flip` and `scramble` keep every letter close to
its own width — narrow, regular and wide cells measured from the text's alphabets — since they show
two glyphs in one cell at once and must not reflow.

## ⚙️ API

The React props, the element's attributes and the player's options are the same settings.

| Option                                 | Attribute                                                       | Default        | What it sets                                                                                       |
| -------------------------------------- | --------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------------------------------- |
| `text`                                 | `text`                                                          | —              | The text; the only one a board needs                                                               |
| `transition`                           | `transition`                                                    | `reel`         | `reel`, `roll`, `flip`, `scramble`                                                                 |
| `surfaceColor`                         | `surface-color`                                                 | from CSS       | The colour under the text, for `flip`'s flaps                                                      |
| `cellWidth`                            | `cell-width`                                                    | per transition | `natural` (`reel`, `roll`), `uniform`                                                              |
| `direction`                            | `direction`                                                     | `random`       | `reel` and `roll`: `random`, `auto`, `up`, `down`                                                  |
| `duration`, `stagger`                  | `duration`, `stagger`                                           | 650, 40        | Ms per cell (`flip` takes 1.6×), ms between consecutive changed cells                              |
| `maxTotalStagger`                      | `max-total-stagger`                                             | —              | The longest the last changed cell may wait, ms: a long change takes a shorter `stagger`            |
| `staggerOrder`                         | `stagger-order`                                                 | `ltr`          | `ltr`, `rtl`, `random`                                                                             |
| `alphabet`                             | `alphabet`                                                      | `auto`         | `auto`, a script (`greek`), or `{ letters: '0123456789ABCDEF' }` (attribute: the letters)          |
| `loading`                              | `loading`                                                       | false          | Random words until it turns false; the real text then lands                                        |
| `loadingLength`                        | `loading-length`                                                | text ±1        | `6` or `{ min: 4, max: 10 }` (attribute: `4-10`)                                                   |
| `loadingWords`                         | `loading-words`                                                 | —              | Your own words while loading, in their order, sending no events (attribute: `ventana, ciudad`)     |
| `loadingWordMs`                        | `loading-word-ms`                                               | 1200 / 430     | Ms each loading word shows: your own / the random ones                                             |
| `seed`                                 | `seed`                                                          | 1              | The same seed plays the same way                                                                   |
| `contentKey`                           | `content-key`                                                   | —              | Replans when it changes even if the text did not: a reused list row                                |
| `animateOnMount`                       | `animate-on-mount`                                              | true           | `false` shows the first text, and the first after `contentKey` changes, at once                    |
| `startingText`                         | `starting-text`                                                 | —              | The text the first show turns from, instead of an empty board                                      |
| `reduceMotion`                         | `reduce-motion`                                                 | `system`       | `system` follows `prefers-reduced-motion`; `always`, `never`                                       |
| `tabularDigits`                        | `tabular-digits`                                                | on             | Digits of one width, so numbers keep still; off with `font-variant-numeric: proportional-nums` too |
| `onTransitionStart`, `onTransitionEnd` | `splitflap-transition-start`, `splitflap-transition-end` events | —              | `{ text }` and `{ text, interrupted }` (an event's `detail`)                                       |

The font, size, weight, colour, line height, letter spacing and letter case (`text-transform`) are the
element's CSS; events and screen readers keep the text you gave. After a change the board cannot observe (a class toggled on an ancestor), call `refresh()` on the element or the
player; font loading is picked up by itself. `SplitflapBoard` also has `update(options)` and
`destroy()`, which puts the plain text back.

**Plain text that turns** — an element of ordinary text, with a board over it only while a change
plays: for pages with hundreds of words, any of which may change. The new text takes its room at once,
so its neighbours never move, and a longer word leaving is cut at that room.

```ts
import { turnText } from '@enavermate/splitflap';

turnText(document.querySelector('#word')!, 'ventana', { duration: 450 });
```

```tsx
import { SplitflapText } from '@enavermate/splitflap/react';

<SplitflapText text={translated ? 'ventana' : 'window'} duration={450} />;
```

Both take the options of a change (not the loading and first-show ones, and no `cellWidth`: a letter
turns in the very place it has in the text, so nothing shifts when the turn starts or ends). A call
midway continues on the same board; with Reduce Motion, or off the screen, the text just changes.
`SplitflapText` renders `text`, or `children` in its place when plain text is not enough: a link, an underline.
The text wraps as any other; a board is one line, so a new text that takes several changes at once,
without a turn.

**The planner** — `createBoard()`, `planTransition(board, input)` and `loadingPlan(length, seed, options)`
return every cell's path, timing and direction as plain data
(`@enavermate/splitflap/planner`, no DOM), so a board's behaviour can be tested without rendering, or
drawn some other way.

## 🔤 Scripts

A cell rolls through the alphabet of its own letter's script, read from the text — no language
setting. A word travels only through the core letters and the extra letters it contains, so a
Ukrainian word never flashes a letter only Belarusian uses. Chinese, Korean and anything else without
an alphabet changes in one step: no script can break a board. Right-to-left scripts are not supported.

## 🧪 Tests and server rendering

On a server the React component renders `<span>{text}</span>`; `<split-flap>` with its text inside is
plain HTML too. In jsdom and happy-dom, which have no canvas, the board stays plain text and reports
every change as finished, so the tests of an app that uses it run unchanged.

## 🌍 Also for React Native and Swift

The same board, plan for plan:
[react-native-splitflap](https://github.com/enavermate/react-native-splitflap) for React Native and
Expo (`npx expo install @enavermate/react-native-splitflap`), and
[SplitflapKit](https://github.com/enavermate/SplitflapKit) for SwiftUI and UIKit. All three share one
planner, checked against the same 131 golden scenarios, so a text animates the same way everywhere.
How it is built: [scivi.dev/oss/react-native-splitflap](https://scivi.dev/oss/react-native-splitflap).

## 🤝 Contributing

Found a bug, or missing something? [Open an issue](https://github.com/enavermate/splitflap/issues/new/choose).
See [CONTRIBUTING](CONTRIBUTING.md); everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md).

## 📄 License

[MIT](LICENSE) © Roman Diukachov
