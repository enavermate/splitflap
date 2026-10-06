"use client";
import {
  SplitflapBoard
} from "./chunk-L4NHPYXD.js";
import "./chunk-6QR3BTCU.js";

// src/react.tsx
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { jsx } from "react/jsx-runtime";
var useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
function Splitflap(props) {
  const {
    text,
    transition,
    surfaceColor,
    cellWidth,
    direction,
    loading,
    loadingLength,
    contentKey,
    animateOnMount,
    duration,
    stagger,
    staggerOrder,
    alphabet,
    seed,
    reduceMotion,
    tabularDigits,
    onTransitionStart,
    onTransitionEnd,
    clock,
    ...spanProps
  } = props;
  const host = useRef(null);
  const board = useRef(null);
  const [initialText] = useState(text);
  const handlers = useRef({ onTransitionStart, onTransitionEnd });
  const options = {
    text,
    transition,
    surfaceColor,
    cellWidth,
    direction,
    loading,
    loadingLength,
    contentKey,
    animateOnMount,
    duration,
    stagger,
    staggerOrder,
    alphabet,
    seed,
    reduceMotion,
    tabularDigits,
    clock,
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
  return /* @__PURE__ */ jsx("span", { ref: host, ...spanProps, children: initialText });
}
export {
  Splitflap
};
