import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Assignment } from "../types";
import { AssignmentCard } from "./AssignmentCard";
import { FaceDownCard } from "./FaceDownCard";
import { ShuffleDeck } from "./ShuffleDeck";
import { Stopwatch } from "./Stopwatch";

interface CardDisplayProps {
  isShuffling: boolean;
  currentAssignment: Assignment | null;
  onDrawCard?: () => void;
  isFullscreen: boolean;
  setIsFullscreen: (val: boolean) => void;
}

export function CardDisplay({ isShuffling, currentAssignment, onDrawCard, isFullscreen, setIsFullscreen }: CardDisplayProps) {
  const [isRestoring, setIsRestoring] = useState(false);
  const [activeCardId, setActiveCardId] = useState<number | null>(null);

  if (currentAssignment && currentAssignment.number !== activeCardId) {
    setActiveCardId(currentAssignment.number);
    setIsRestoring(false);
  } else if (!currentAssignment && activeCardId !== null) {
    setActiveCardId(null);
    setIsRestoring(false);
  }

  const hasTimeLimit = currentAssignment && (currentAssignment.minimumDuration !== null || currentAssignment.maximumDuration !== null);

  useEffect(() => {
    if (isShuffling) {
      setIsFullscreen(false);
      setIsRestoring(false);
    }
  }, [isShuffling]);

  const handleToggleFullscreen = () => {
    if (isFullscreen) {
      setIsRestoring(true);
      setIsFullscreen(false);
    } else {
      setIsRestoring(false);
      setIsFullscreen(true);
    }
  };

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start gap-5 sm:gap-6 min-h-[300px] relative">
      <AnimatePresence>
        {/* Fullscreen backdrop layer */}
        {isFullscreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-40 bg-[#fafafa]/98 backdrop-blur-md overflow-hidden ${hasTimeLimit ? "pb-14 sm:pb-16" : ""}`}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* Fullscreen close button */}
        {isFullscreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[70] pointer-events-auto"
          >
            <button 
              onClick={() => handleToggleFullscreen()}
              className="p-2 bg-white hover:bg-gray-100 rounded-full text-gray-700 transition shadow-sm border border-gray-200"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-[88px] sm:min-h-[96px] w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] mx-auto shrink-0 flex items-center justify-center relative touch-none pointer-events-none z-20">
        <AnimatePresence mode="popLayout">
          {/* Inline stopwatch visible in normal mode */}
          {!isShuffling && hasTimeLimit && currentAssignment && !isFullscreen && (
            <motion.div
              layout
              transition={{ type: "tween", duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full pointer-events-auto"
            >
              <Stopwatch assignment={currentAssignment} isFullscreen={false} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div 
        className={
          isFullscreen
            ? `fixed top-0 left-0 right-0 z-[45] flex items-center justify-center pointer-events-none ${hasTimeLimit ? "bottom-[4rem] sm:bottom-[4.5rem]" : "bottom-0"}`
            : "relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] max-h-[70vh] aspect-[2.5/3.5] mx-auto z-30"
        }
        style={
          isFullscreen 
            ? { transformStyle: "preserve-3d", perspective: "1000px" }
            : { transformStyle: "preserve-3d", perspective: "1000px", maxHeight: "calc(100dvh - 300px)" }
        }
      >
        {isShuffling ? (
          <div className="w-full h-full" style={{ transformStyle: "preserve-3d" }}>
            <ShuffleDeck />
          </div>
        ) : (
          <>
            {/* The underlying deck representing the remaining cards */}
            <div 
              className={isFullscreen ? "hidden" : "absolute inset-0 w-full h-full cursor-pointer touch-manipulation z-10"}
              onClick={(e) => {
                e.stopPropagation();
                if (onDrawCard) onDrawCard();
              }}
            >
              <FaceDownCard />
            </div>

            {/* 3D Container for the active assignment card */}
            <motion.div
              layout
              transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
              className={
                isFullscreen 
                  ? "relative z-20 pointer-events-none" 
                  : "absolute inset-0 w-full h-full z-20 pointer-events-none"
              }
              style={
                isFullscreen 
                  ? { 
                      aspectRatio: "2.5 / 3.5",
                      width: `min(calc(100dvw - 2rem), calc((100dvh - ${hasTimeLimit ? "8.5rem" : "4rem"}) * 2.5 / 3.5))`,
                      transformStyle: "preserve-3d"
                    } 
                  : { 
                      transformStyle: "preserve-3d" 
                    }
              }
            >
              <AnimatePresence>
                {/* The active card being displayed and animated */}
                {currentAssignment && (
                  <motion.div
                    key={currentAssignment.number}
                    initial={
                      isFullscreen 
                        ? { x: "120vw", opacity: 1, rotateY: 0, z: 0, rotateZ: 8, y: 0, scale: 0.95 }
                        : { rotateY: 180, z: 0, x: -50, y: -20, rotateZ: -10, visibility: "hidden", zIndex: 10 }
                    }
                    animate={
                      isFullscreen
                        ? { 
                            x: "0vw", 
                            y: 0,
                            rotateY: 0,
                            z: 0,
                            rotateZ: 0,
                            scale: 1,
                            opacity: 1, 
                            zIndex: 20, 
                            transition: { 
                              duration: 0.5, 
                              ease: [0.2, 0.8, 0.2, 1],
                              scale: { duration: 0.5, ease: "easeInOut", delay: 0.1 },
                              x: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1], delay: 0.1 }
                            } 
                          }
                        : { 
                            rotateY: 0,
                            z: isRestoring ? 0 : [0, 300, 0],
                            x: 0,
                            y: 0,
                            rotateZ: 0,
                            scale: 1,
                            visibility: "visible",
                            zIndex: 20,
                            transition: isRestoring
                              ? { duration: 0.4, ease: "easeInOut" }
                              : { 
                                  duration: 0.5, 
                                  ease: "easeOut",
                                  delay: 0.3,
                                  visibility: { delay: 0.3 },
                                  z: { duration: 0.5, ease: "easeInOut", delay: 0.3 },
                                  zIndex: { duration: 0.01, delay: 0.3 }
                                }
                          }
                    }
                  exit={
                    isFullscreen
                      ? { 
                          x: "-120vw", 
                          y: 0,
                          rotateY: 0,
                          z: 0,
                          rotateZ: -8,
                          scale: 0.95,
                          opacity: 1, 
                          zIndex: 10,
                          transition: { 
                            duration: 0.35, 
                            ease: [0.4, 0, 1, 1], // easeIn for exiting
                            scale: { duration: 0.35, ease: "easeInOut" }
                          } 
                        }
                      : { 
                          x: ["0%", "110%", "110%", "0%"],
                          y: ["0%", "-5%", "-5%", "0%"],
                          rotateZ: [0, 8, 7, 0],
                          scale: [1, 1.05, 0.9, 0.95],
                          z: [0, 0, -20, -20],
                          zIndex: 50,
                          opacity: [1, 1, 1, 0],
                          transition: {
                            duration: 0.55,
                            ease: "easeInOut",
                            times: [0, 0.4, 0.6, 1],
                            zIndex: { duration: 0.01 }
                          }
                        }
                  }
                  className="absolute inset-0 w-full h-full cursor-pointer touch-manipulation z-20 pointer-events-auto"
                  style={{ transformStyle: "preserve-3d" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onDrawCard) onDrawCard();
                  }}
                >
                  <div 
                    className="absolute inset-0 w-full h-full rounded-2xl sm:rounded-3xl shadow-xl bg-white" 
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(0deg)" }}
                  >
                    <AssignmentCard 
                      assignment={currentAssignment} 
                      onToggleFullscreen={handleToggleFullscreen}
                      isFullscreen={isFullscreen}
                    />
                  </div>
                  <div 
                    className="absolute inset-0 w-full h-full rounded-2xl sm:rounded-3xl shadow-xl bg-white" 
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <FaceDownCard />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          </>
        )}
      </div>

      {/* Stopwatch in fullscreen mode */}
      {isFullscreen && (
        <AnimatePresence mode="popLayout">
          {/* Fullscreen stopwatch anchored to the bottom */}
          {!isShuffling && hasTimeLimit && currentAssignment && (
            <motion.div
              layout
              transition={{ type: "tween", duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="w-full fixed bottom-0 left-0 right-0 z-50 pointer-events-none"
            >
              <div className="w-full pointer-events-auto">
                <Stopwatch assignment={currentAssignment} isFullscreen={true} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
