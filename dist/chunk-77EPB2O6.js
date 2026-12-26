import {
  ON_TEXT,
  SplitflapBoard
} from "./chunk-OAZ5OKME.js";

// src/player/turn.ts
var turnings = /* @__PURE__ */ new WeakMap();
function turnText(element, text, options = {}) {
  const turning = turnings.get(element);
  turning?.stage.remove();
  const from = element.textContent ?? "";
  if (from !== text) element.textContent = text;
  if (turning) element.append(turning.stage);
  turnOver(element, from, text, options);
}
function turnOver(element, from, to, options) {
  const current = turnings.get(element);
  const played = {
    ...options,
    cellWidth: ON_TEXT,
    // The digits as the page set them, or the board would land beside its own text.
    tabularDigits: options.tabularDigits ?? getComputedStyle(element).fontVariantNumeric.includes("tabular-nums"),
    text: to,
    startingText: from,
    onTransitionEnd: (event) => {
      if (!event.interrupted) endTurn(element);
      options.onTransitionEnd?.(event);
    }
  };
  const changeAtOnce = () => {
    endTurn(element);
    queueMicrotask(
      () => options.onTransitionEnd?.({ text: to, interrupted: false })
    );
  };
  if (current) {
    if (wraps(element, current.stage)) {
      changeAtOnce();
      return;
    }
    place(element, current.stage, current.host);
    current.board.update(played);
    return;
  }
  if (from === to) return;
  if (!canTurn(element, options) || wraps(element, null)) {
    changeAtOnce();
    return;
  }
  const stage = element.ownerDocument.createElement("span");
  const host = element.ownerDocument.createElement("span");
  const { visibility, position } = element.style;
  const { position: laidOut } = getComputedStyle(element);
  if (laidOut === "static") element.style.position = "relative";
  stage.append(host);
  stage.style.position = "absolute";
  element.append(stage);
  const board = new SplitflapBoard(host, played);
  place(element, stage, host);
  element.style.visibility = "hidden";
  turnings.set(element, { board, stage, host, visibility, position });
}
function textOf(element, stage) {
  const range = element.ownerDocument.createRange();
  range.selectNodeContents(element);
  if (stage) range.setEndBefore(stage);
  return range;
}
function wraps(element, stage) {
  const boxes = [...textOf(element, stage).getClientRects()].filter(
    (box) => box.height > 0
  );
  const first = boxes[0];
  return first !== void 0 && boxes.some((box) => Math.abs(box.top - first.top) > first.height / 2);
}
function place(element, stage, host) {
  const box = element.getBoundingClientRect();
  const text = textOf(element, stage).getBoundingClientRect();
  const anchor = anchorOf(getComputedStyle(element));
  Object.assign(stage.style, { width: "1000px", height: "1000px" });
  const thousand = stage.getBoundingClientRect();
  const x = thousand.width / 1e3 || 1;
  const y = thousand.height / 1e3 || 1;
  Object.assign(stage.style, {
    position: "absolute",
    left: `${(text.left - box.left) / x - element.clientLeft}px`,
    top: `${(text.top - box.top) / y - element.clientTop}px`,
    width: `${text.width / x}px`,
    height: `${text.height / y}px`,
    // A longer word leaving would lie over the neighbours, so it is cut at the new one's room.
    clipPath: "inset(-100% -0.5px)",
    visibility: "visible",
    pointerEvents: "none"
  });
  Object.assign(host.style, {
    position: "absolute",
    left: `${100 * anchor}%`,
    top: "50%",
    transform: `translate(${-100 * anchor}%, -50%)`,
    // The old text may be wider than the room the new one takes; the board sets its own width.
    maxWidth: "none"
  });
}
function endTurn(element) {
  const turning = turnings.get(element);
  if (!turning) return;
  turnings.delete(element);
  turning.board.destroy();
  turning.stage.remove();
  element.style.visibility = turning.visibility;
  element.style.position = turning.position;
}
function anchorOf(style) {
  if (style.textAlign === "center" || style.textAlign === "-webkit-center")
    return 0.5;
  const end = style.direction === "rtl" ? "start" : "end";
  return style.textAlign === "right" || style.textAlign === end ? 1 : 0;
}
function canTurn(element, options) {
  const view = element.ownerDocument.defaultView;
  if (!view || !element.isConnected) return false;
  const setting = options.reduceMotion ?? "system";
  if (setting === "always") return false;
  if (setting === "system" && view.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
    return false;
  const { top, bottom, left, right } = element.getBoundingClientRect();
  const onScreen = bottom > top && right > left && bottom > 0 && right > 0 && top < view.innerHeight && left < view.innerWidth;
  return onScreen && hasCanvas(element.ownerDocument);
}
function hasCanvas(doc) {
  try {
    return doc.createElement("canvas").getContext("2d") !== null;
  } catch {
    return false;
  }
}

export {
  turnText,
  turnOver,
  endTurn
};
