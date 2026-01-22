"use client";
import { useCallback, useEffect, useState } from "react";

type TimerMode = "focus" | "break";
// Time to minutes
const focustTime = 25;
const breakTime = 5;

export default function useTimer() {
  const [mode, setMode] = useState<TimerMode>("focus");
  const [timeLeft, setTimeLeft] = useState(focustTime * 60); // 25 mins in seconds
  const [isActive, setIsActive] = useState<boolean>(false);

  const getDuration = useCallback((timerMode: TimerMode) => {
    return timerMode === "focus" ? focustTime * 60 : breakTime * 60;
  }, []);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(getDuration(mode));
  };

  const toggleTimer = () => {
    setIsActive((prev) => !prev);
  };

  const switchMode = useCallback(() => {
    const newMode = mode === "focus" ? "break" : "focus";
    setMode(newMode);
    setTimeLeft(getDuration(newMode));
  }, [mode]);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);

  useEffect(() => {
    if (timeLeft === 0) {
      switchMode();
    }
  }, [timeLeft, switchMode]);

  return {
    mode,
    timeLeft,
    toggleTimer,
    isActive,
    resetTimer,
    switchMode,
  };
}
