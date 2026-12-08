import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";
import { Assignment } from "../types";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { i18n } from "../i18n";

interface StopwatchProps {
  assignment: Assignment;
  isFullscreen?: boolean;
}

const playAlarm = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // A serene, soft chime
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.2); // E5
    osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.4); // G5 
    osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.6); // C6

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, ctx.currentTime + 0.6);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 3.5);
  } catch (err) {
    console.error("Audio playback failed", err);
  }
};

const playFriendlyAlarm = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // A friendly, softer two-note rising chime
    osc.type = "sine";
    osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
    osc.frequency.setValueAtTime(554.37, ctx.currentTime + 0.3); // C#5

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.15, ctx.currentTime + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 2.5);
  } catch (err) {
    console.error("Audio playback failed", err);
  }
};

// --- Shared State for Stopwatch across instances ---
let globalElapsed = 0;
let globalIsRunning = false;
let globalAssignmentNum: number | null = null;
let globalInterval: number | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function startGlobalInterval() {
  if (globalInterval !== null) return;
  globalInterval = window.setInterval(() => {
    globalElapsed += 1;
    notify();
  }, 1000);
}

function stopGlobalInterval() {
  if (globalInterval !== null) {
    window.clearInterval(globalInterval);
    globalInterval = null;
  }
}

function useSharedStopwatch(assignmentNumber: number) {
  const [stamp, setStamp] = useState({});

  useEffect(() => {
    if (globalAssignmentNum !== assignmentNumber) {
      globalAssignmentNum = assignmentNumber;
      globalElapsed = 0;
      globalIsRunning = false;
      stopGlobalInterval();
      notify();
    }
  }, [assignmentNumber]);

  useEffect(() => {
    const listener = () => setStamp({});
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const toggleTimer = () => {
    globalIsRunning = !globalIsRunning;
    if (globalIsRunning) {
      startGlobalInterval();
    } else {
      stopGlobalInterval();
    }
    notify();
  };

  const resetTimer = () => {
    globalIsRunning = false;
    globalElapsed = 0;
    stopGlobalInterval();
    notify();
  };

  return {
    elapsed: globalElapsed,
    isRunning: globalIsRunning,
    toggleTimer,
    resetTimer,
  };
}
// ---------------------------------------------------

export function Stopwatch({ assignment, isFullscreen }: StopwatchProps) {
  const { elapsed, isRunning, toggleTimer, resetTimer } = useSharedStopwatch(assignment.number);

  const min = assignment.minimumDuration;
  const max = assignment.maximumDuration;

  useEffect(() => {
    // Only play alarms when actively running across a second boundary
    if (isRunning) {
      if (max !== null && elapsed === max) {
        playAlarm();
      } else if (min !== null && elapsed === min) {
        playFriendlyAlarm();
      }
    }
  }, [elapsed, max, min, isRunning]);

  let title = i18n.stopwatch.titleDefault;
  let message = "";
  let colorClass = "text-gray-900 border-gray-200 bg-white";
  let textColor = "text-gray-900";
  let progressColor = "bg-gray-900";

  if (min !== null && elapsed < min) {
    // Under minimum
    title = i18n.stopwatch.minimumNotReached.title;
    message = i18n.stopwatch.minimumNotReached.message;
    colorClass = "border-amber-200 bg-amber-50";
    textColor = "text-amber-700";
    progressColor = "bg-amber-500";
  } else if (max !== null && elapsed >= max) {
    // Over maximum
    title = i18n.stopwatch.maximumReached.title;
    message = i18n.stopwatch.maximumReached.message;
    colorClass = "border-red-200 bg-red-50";
    textColor = "text-red-700";
    progressColor = "bg-red-500";
  } else {
    // Within bounds (or no bounds set)
    const content = min !== null 
      ? i18n.stopwatch.betweenLimits 
      : i18n.stopwatch.belowMaximum;

    title = content.title;
    message = content.message;
    colorClass = "border-green-200 bg-green-50";
    textColor = "text-green-700";
    progressColor = "bg-green-500";
  }

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const calculateProgress = () => {
    if (min !== null && max !== null) {
       // if we are < min, scale between 0 and 50% based on min
       if (elapsed <= min) return Math.min(50, (elapsed / min) * 50);
       // if we are between min and max, scale 50% to 100% based on max
       return Math.min(100, 50 + ((elapsed - min) / (max - min)) * 50);
    }
    if (max !== null) {
      return Math.min(100, (elapsed / max) * 100);
    }
    if (min !== null) {
      return Math.min(100, (elapsed / min) * 100);
    }
    return 0;
  };

  if (isFullscreen) {
    return (
      <div 
        className={cn("w-full flex items-center min-h-[4rem] sm:min-h-[4.5rem] py-1.5 px-4 sm:px-8 border-t border-gray-200/50 cursor-pointer relative overflow-hidden backdrop-blur-md shadow-[0_-4px_15px_-3px_rgba(0,0,0,0.05)] text-left", colorClass, "rounded-none border-x-0 border-b-0")}
        onClick={toggleTimer}
      >
         {/* Animated top progress bar for fullscreen stopwatch */}
         <motion.div 
           className={cn("absolute top-0 left-0 h-1 transition-all duration-1000 z-0", progressColor)} 
           style={{ width: `${calculateProgress()}%` }} 
         />
         <div className="flex items-center gap-4 sm:gap-6 flex-1 relative z-10 max-w-4xl mx-auto h-full">
            <button
              onClick={(e) => { e.stopPropagation(); toggleTimer(); }}
              className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 transition-transform shadow-sm hover:scale-105 active:scale-95", progressColor)}
            >
              {isRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            
            <div className={cn("text-xl sm:text-2xl font-mono font-bold tracking-tighter w-20 flex-shrink-0", textColor)}>
              {formatTime(elapsed)}
            </div>

            <div className={cn("flex-1 text-sm font-medium block", textColor, "opacity-90")}>
              {message}
            </div>

            <button
              onClick={(e) => { e.stopPropagation(); resetTimer(); }}
              className={cn("w-10 h-10 rounded-full flex items-center justify-center border-2 hover:bg-black/5 active:scale-95 transition-all flex-shrink-0 ml-auto md:ml-0", textColor)}
              style={{ borderColor: "currentColor", backgroundColor: "transparent" }}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
         </div>
      </div>
    );
  }

  return (
    <div 
      className={cn(
        "w-full flex items-center min-h-[5.5rem] sm:min-h-[6rem] px-4 py-0.5 cursor-pointer relative overflow-hidden backdrop-blur-md transition-colors duration-500 rounded-2xl border-2 shadow-sm", 
        colorClass
      )}
      onClick={toggleTimer}
    >
       {/* Animated bottom progress bar for normal view stopwatch */}
       <motion.div 
         className={cn("absolute bottom-0 left-0 h-1 transition-all duration-1000 z-0 opacity-100", progressColor)} 
         style={{ width: `${calculateProgress()}%` }} 
       />
       <div className="flex items-center gap-4 flex-1 relative z-10 w-full mx-auto h-full pr-1">
          <button
            onClick={(e) => { e.stopPropagation(); toggleTimer(); }}
            className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 transition-transform shadow-sm hover:scale-105 active:scale-95", progressColor)}
          >
            {isRunning ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>
          
          <div className="flex flex-col items-center justify-center flex-1 min-w-0">
            <div className={cn("text-xl sm:text-2xl font-mono font-bold tracking-tighter text-center leading-none", textColor)}>
              {formatTime(elapsed)}
            </div>
            <div className={cn("text-xs sm:text-sm font-medium w-full text-center mt-2 px-2", textColor, "opacity-90")}>
              {message}
            </div>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); resetTimer(); }}
            className={cn("w-10 h-10 rounded-full flex items-center justify-center border-2 hover:bg-black/5 active:scale-95 transition-all flex-shrink-0 ml-auto", textColor)}
            style={{ borderColor: "currentColor", backgroundColor: "transparent" }}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
       </div>
    </div>
  );
}
