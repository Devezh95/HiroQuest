import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  type WheelPrize,
  PRIZE_CYCLE,
  WHEEL_MAX_STREAK,
  WHEEL_STRIP_GAP_PX,
  WHEEL_TIMING,
} from "../../config/wheel";
import { useWheelCooldown } from "../../hooks/useWheelCooldown";
import { useWheelStreak } from "../../hooks/useWheelStreak";
import { buildStrip, computeStreakHighlight, prizeAt } from "../../lib/wheel/prizes";

export interface WheelStateProps {
  onWinPrize: (prize: WheelPrize) => void;
}

export interface WheelStateReturn {
  // Refs
  viewportRef: React.RefObject<HTMLDivElement | null>;
  stripRef: React.RefObject<HTMLDivElement | null>;
  
  stripLen: number;
  viewportW: number;
  cardW: number;
  layoutReady: boolean;
  
  lockedIndex: number;
  translateX: number;
  transition: string | undefined;
  
  isSpinning: boolean;
  
  streak: number;
  streakHighlight: ReturnType<typeof computeStreakHighlight>;
  onCooldown: boolean;
  nextSpinAt: number | null;
  streakClaimReady: boolean;
  
  strip: ReturnType<typeof buildStrip>;
  
  spin: () => void;
  onStripTransitionEnd: (e: React.TransitionEvent<HTMLDivElement>) => void;
  syncLayout: () => void;
  claimStreakReward: () => void;
}

export function useWheelState({ onWinPrize }: WheelStateProps): WheelStateReturn {
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const [stripLen, setStripLen] = useState(96);
  const [viewportW, setViewportW] = useState(0);
  const [cardW, setCardW] = useState(0);
  const [lockedIndex, setLockedIndex] = useState(14);
  const [txOverride, setTxOverride] = useState<number | null>(null);
  const [transition, setTransition] = useState<string | undefined>(undefined);
  const [isSpinning, setIsSpinning] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const { nextSpinAt, scheduleNextSpin } = useWheelCooldown();
  const { streak, streakClaimReady, reset: resetStreak, registerWin } =
    useWheelStreak();

  const streakHighlight = useMemo(
    () => computeStreakHighlight(streak),
    [streak]
  );

  const slot = useMemo(
    () => (cardW > 0 ? cardW + WHEEL_STRIP_GAP_PX : WHEEL_STRIP_GAP_PX),
    [cardW]
  );

  const atRestTx =
    viewportW > 0 && cardW > 0
      ? viewportW / 2 - cardW / 2 - lockedIndex * slot
      : 0;

  const translateX = txOverride !== null ? txOverride : atRestTx;
  const layoutReady = viewportW > 0 && cardW > 0;

  const strip = useMemo(() => buildStrip(0, stripLen), [stripLen]);

  const onCooldown =
    nextSpinAt !== null && nextSpinAt > now && !isSpinning;

  const syncLayout = useCallback(() => {
    const vp = viewportRef.current;
    const stripEl = stripRef.current;
    if (!vp || !stripEl) return;
    const first = stripEl.querySelector<HTMLElement>("[data-wheel-card]");
    if (!first) return;
    const rect = first.getBoundingClientRect();
    setViewportW(vp.clientWidth);
    setCardW(rect.width);
  }, []);

  useLayoutEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    syncLayout();
    const ro = new ResizeObserver(() => syncLayout());
    ro.observe(vp);
    return () => ro.disconnect();
  }, [syncLayout, stripLen]);

  useLayoutEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const spin = useCallback(() => {
    if (!layoutReady || isSpinning) return;
    if (streak >= WHEEL_MAX_STREAK) return;
    if (nextSpinAt && nextSpinAt > now) return;

    const centerOffset = viewportW / 2 - cardW / 2;
    const current = Math.round((centerOffset - translateX) / slot);
    const extraCells = 28 + Math.floor(Math.random() * 24);
    const fullLoops = 5 + Math.floor(Math.random() * 4);
    const targetIndex = current + extraCells + fullLoops * PRIZE_CYCLE.length;

    const needLen = targetIndex + 20;
    if (needLen > stripLen) {
      setStripLen(needLen);
    }

    const targetTx = centerOffset - targetIndex * slot;
    setIsSpinning(true);
    setTransition(undefined);

    const run = () => {
      setTransition(
        `transform ${WHEEL_TIMING.spinMs}ms cubic-bezier(0.1, 0.82, 0.14, 1)`
      );
      setTxOverride(targetTx);
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(run);
    });
  }, [
    layoutReady,
    isSpinning,
    viewportW,
    cardW,
    slot,
    translateX,
    stripLen,
    nextSpinAt,
    streak,
    now,
  ]);

  const onStripTransitionEnd = useCallback(
    (e: React.TransitionEvent<HTMLDivElement>) => {
      if (e.propertyName !== "transform") return;
      if (!viewportW || !cardW) return;
      const centerOffset = viewportW / 2 - cardW / 2;
      const endTx = txOverride ?? atRestTx;
      const idx = Math.round((centerOffset - endTx) / slot);
      setLockedIndex(idx);
      setIsSpinning(false);
      setTransition(undefined);
      setTxOverride(null);
      scheduleNextSpin(Date.now() + WHEEL_TIMING.cooldownMs);
      const prize = prizeAt(idx);
      onWinPrize(prize);
      registerWin(prize);
    },
    [
      viewportW,
      cardW,
      slot,
      txOverride,
      atRestTx,
      scheduleNextSpin,
      registerWin,
      onWinPrize,
    ]
  );

  const claimStreakReward = useCallback(() => {
    resetStreak();
  }, [resetStreak]);

  return {
    viewportRef,
    stripRef,
    stripLen,
    viewportW,
    cardW,
    layoutReady,
    lockedIndex,
    translateX,
    transition,
    isSpinning,
    streak,
    streakHighlight,
    onCooldown,
    nextSpinAt,
    streakClaimReady,
    strip,
    spin,
    onStripTransitionEnd,
    syncLayout,
    claimStreakReward,
  };
}
