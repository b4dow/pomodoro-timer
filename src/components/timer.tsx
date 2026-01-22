"use client";
import useTimer from "@/hooks/use-timer";
import clsx from "clsx";

export function Timer() {
  const { mode, timeLeft, toggleTimer, isActive, resetTimer, switchMode } =
    useTimer();

  // Format time as MM:SS
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  return (
    <div className="max-w-sm bg-white shadow-xl w-full p-6 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-medium capitalize">
          {mode === "focus" ? "🔥 Focus Time" : " 🧃 Break Time"}
        </h2>
        <div className="text-sm text-gray-500">Sessions: 1 </div>
      </div>
      <div
        className={clsx("text-center text-6xl font-bold mb-6", {
          "text-red-600": mode === "focus",
          "text-green-600": mode === "break",
        })}
      >
        {formattedTime}
      </div>
      <div className="flex justify-center space-x-4 mb-4">
        <button
          onClick={toggleTimer}
          className="bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-lg text-white"
        >
          {isActive ? "Pause" : "Start"}
        </button>
        <button
          onClick={resetTimer}
          className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded-lg "
        >
          Reset
        </button>
      </div>
      <button
        onClick={switchMode}
        className="w-full bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-600 py-2"
      >
        Switch to {mode === "focus" ? "Break" : "Focus"}
      </button>
    </div>
  );
}
