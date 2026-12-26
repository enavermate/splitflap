"use client";
import {
  endTurn,
  turnOver
} from "./chunk-77EPB2O6.js";
import {
  SplitflapBoard
} from "./chunk-OAZ5OKME.js";
import "./chunk-KDTKXBNM.js";

// src/react.tsx
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { jsx } from "react/jsx-runtime";
var useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
var OPTIONS = [
  "text",
  "transition",
  "surfaceColor",
  "cellWidth",
  "direction",
  "loading",
  "loadingLength",
  "loadingWords",
  "loadingWordMs",
  "contentKey",
  "animateOnMount",
  "startingText",
  "duration",
  "stagger",
  "maxTotalStagger",
  "staggerOrder",
  "alphabet",
  "seed",
  "reduceMotion",
  "tabularDigits",
  "clock",
  "onTransitionStart",
  "onTransitionEnd"
];
function split(props) {
  const options = {};
  const span = { ...props };
  for (const name of OPTIONS) {
    options[name] = span[name];
    delete span[name];
  }
  return { options, span };
}
function Splitflap(props) {
  const { text, onTransitionStart, onTransitionEnd } = props;
  const host = useRef(null);
  const board = useRef(null);
  const [initialText] = useState(text);
  const handlers = useRef({ onTransitionStart, onTransitionEnd });
  const { options: given, span } = split(props);
  const options = {
    ...given,
    onTransitionStart: (event) => handlers.current.onTransitionStart?.(event),
    onTransitionEnd: (event) => handlers.current.onTransitionEnd?.(event)
  };
  useIsomorphicLayoutEffect(() => {
    board.current = new SplitflapBoard(host.current, options);
    return () => {
      board.current?.destroy();
      board.current = null;
    };
  }, []);
  useIsomorphicLayoutEffect(() => {
    handlers.current = { onTransitionStart, onTransitionEnd };
    board.current?.update(options);
  });
  return /* @__PURE__ */ jsx("span", { ref: host, ...span, children: initialText });
}
function SplitflapText({ children, ...props }) {
  const { text } = props;
  const host = useRef(null);
  const shown = useRef(text);
  const { options, span } = split(props);
  useIsomorphicLayoutEffect(() => {
    const from = shown.current;
    shown.current = text;
    if (from !== text) {
      turnOver(host.current, from, text, options);
    }
  });
  useIsomorphicLayoutEffect(() => {
    const element = host.current;
    return () => endTurn(element);
  }, []);
  return /* @__PURE__ */ jsx("span", { ref: host, ...span, children: /* @__PURE__ */ jsx("span", { children: children ?? text }) });
}
export {
  Splitflap,
  SplitflapText
};
