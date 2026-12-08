/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, useRef } from "react";
import { assignments } from "./data";
import { Assignment, Intensity, Sex, FilterOption } from "./types";
import { Header } from "./components/Header";
import { Filters } from "./components/Filters";
import { CardDisplay } from "./components/CardDisplay";
import { Footer } from "./components/Footer";
import { FullscreenFilterBar } from "./components/FullscreenFilterBar";
import { SHUFFLE_TOTAL_DURATION_MS } from "./constants";

export default function App() {
  const [selectedGender, setSelectedGender] = useState<Sex | FilterOption>(FilterOption.ALL);
  const [selectedIntensity, setSelectedIntensity] = useState<Intensity | FilterOption>(FilterOption.ALL);
  const [currentAssignment, setCurrentAssignment] = useState<Assignment | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const filteredAssignments = useMemo(() => {
    return assignments.filter((a) => {
      let genderMatch = selectedGender === FilterOption.ALL;
      if (!genderMatch) {
        genderMatch = a.sex === null || a.sex === selectedGender;
      }
      
      let intensityMatch = selectedIntensity === FilterOption.ALL;
      if (!intensityMatch) {
        intensityMatch = a.intensity === selectedIntensity;
      }
      return genderMatch && intensityMatch;
    });
  }, [selectedGender, selectedIntensity]);

  const isInitialMount = useRef(true);

  // We need a ref for isFullscreen to use it in the dependencies array carefully 
  const isFullscreenRef = useRef(isFullscreen);
  useEffect(() => {
    isFullscreenRef.current = isFullscreen;
  }, [isFullscreen]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    
    // In fullscreen mode, if we change filter, pick the next card instantly without shuffling animation
    if (isFullscreenRef.current) {
      if (filteredAssignments.length === 0) {
        setCurrentAssignment(null);
        return;
      }
      
      setCurrentAssignment((prev) => {
        let next;
        if (filteredAssignments.length === 1) {
          next = filteredAssignments[0];
        } else {
          do {
            next = filteredAssignments[Math.floor(Math.random() * filteredAssignments.length)];
          } while (next === prev && filteredAssignments.length > 1);
        }
        return next;
      });
      return;
    }

    setCurrentAssignment(null);
    setIsShuffling(true);
    const t = setTimeout(() => {
      setIsShuffling(false);
    }, SHUFFLE_TOTAL_DURATION_MS);
    
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGender, selectedIntensity, filteredAssignments]);

  const pickRandom = () => {
    if (isShuffling || filteredAssignments.length === 0) return;
    
    setCurrentAssignment((prev) => {
      let next;
      // If there's only one, just set it
      if (filteredAssignments.length === 1) {
        next = filteredAssignments[0];
      } else {
        // Pick a random one that isn't the current one if possible
        do {
          next = filteredAssignments[Math.floor(Math.random() * filteredAssignments.length)];
        } while (next === prev && filteredAssignments.length > 1);
      }
      return next;
    });
  };

  const hasTimeLimit = currentAssignment && (currentAssignment.minimumDuration !== null || currentAssignment.maximumDuration !== null);

  return (
    <div className="h-[100dvh] bg-[#fafafa] text-gray-900 font-sans selection:bg-orange-100 overflow-hidden flex flex-col">
      <div className="max-w-5xl mx-auto px-6 py-6 md:py-8 flex flex-col h-full w-full">
        <div className="max-w-md mx-auto w-full flex-none">
          <Header />

          <Filters
            selectedGender={selectedGender}
            setSelectedGender={setSelectedGender}
            selectedIntensity={selectedIntensity}
            setSelectedIntensity={setSelectedIntensity}
            isShuffling={isShuffling}
            hasAssignments={filteredAssignments.length > 0}
            onPickRandom={pickRandom}
            hasCurrentAssignment={currentAssignment !== null}
          />
        </div>

        <CardDisplay
          isShuffling={isShuffling}
          currentAssignment={currentAssignment}
          onDrawCard={pickRandom}
          isFullscreen={isFullscreen}
          setIsFullscreen={setIsFullscreen}
        />

        {isFullscreen && (
          <FullscreenFilterBar
            selectedGender={selectedGender}
            setSelectedGender={setSelectedGender}
            selectedIntensity={selectedIntensity}
            setSelectedIntensity={setSelectedIntensity}
          />
        )}

        <div className="max-w-md mx-auto w-full flex-none mt-auto">
          <Footer />
        </div>
      </div>
    </div>
  );
}
