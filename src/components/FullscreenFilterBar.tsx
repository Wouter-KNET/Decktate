import { Layers, Feather, Flame, Venus, Mars, VenusAndMars } from "lucide-react";
import { HeartWithSparkles } from "./Filters";
import { FilterOption, Sex, Intensity } from "../types";
import { cn } from "@/lib/utils";

interface FullscreenFilterBarProps {
  selectedGender: Sex | FilterOption;
  setSelectedGender: (gender: Sex | FilterOption) => void;
  selectedIntensity: Intensity | FilterOption;
  setSelectedIntensity: (intensity: Intensity | FilterOption) => void;
}

export function FullscreenFilterBar({
  selectedGender,
  setSelectedGender,
  selectedIntensity,
  setSelectedIntensity,
}: FullscreenFilterBarProps) {
  return (
    <div className="fixed top-4 left-0 right-0 z-[60] flex items-center justify-center pointer-events-none">
      <div className="flex items-center gap-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-gray-200/50 pointer-events-auto">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setSelectedGender(FilterOption.ALL)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              selectedGender === FilterOption.ALL
                ? "bg-rose-50 text-rose-700"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <VenusAndMars className={cn("w-4 h-4", selectedGender === FilterOption.ALL ? "fill-rose-200" : "")} />
          </button>
          <button
            onClick={() => setSelectedGender(Sex.MALE)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              selectedGender === Sex.MALE
                ? "bg-blue-50 text-blue-700"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <Mars className={cn("w-4 h-4", selectedGender === Sex.MALE ? "fill-blue-200" : "")} />
          </button>
          <button
            onClick={() => setSelectedGender(Sex.FEMALE)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              selectedGender === Sex.FEMALE
                ? "bg-fuchsia-50 text-fuchsia-700"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <Venus className={cn("w-4 h-4", selectedGender === Sex.FEMALE ? "fill-fuchsia-200" : "")} />
          </button>
        </div>

        <div className="w-px h-6 bg-gray-200" />

        <div className="flex items-center gap-1">
          <button
            onClick={() => setSelectedIntensity(FilterOption.ALL)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              selectedIntensity === FilterOption.ALL
                ? "bg-gray-100 text-gray-800"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <Layers className="w-4 h-4" />
          </button>
          <button
            onClick={() => setSelectedIntensity(Intensity.TENDER)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              selectedIntensity === Intensity.TENDER
                ? "bg-blue-50 text-blue-700"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <Feather className={cn("w-4 h-4", selectedIntensity === Intensity.TENDER ? "text-blue-500 fill-blue-200" : "")} />
          </button>
          <button
            onClick={() => setSelectedIntensity(Intensity.INTIMATE)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              selectedIntensity === Intensity.INTIMATE
                ? "bg-orange-50 text-orange-700"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <HeartWithSparkles 
              className={cn("w-4 h-4", selectedIntensity === Intensity.INTIMATE ? "text-orange-500" : "")}
              heartClassName={selectedIntensity === Intensity.INTIMATE ? "fill-orange-200" : ""}
            />
          </button>
          <button
            onClick={() => setSelectedIntensity(Intensity.FIERY)}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center transition-all",
              selectedIntensity === Intensity.FIERY
                ? "bg-red-50 text-red-700"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            )}
          >
            <Flame className={cn("w-4 h-4", selectedIntensity === Intensity.FIERY ? "text-red-500 fill-red-200" : "")} />
          </button>
        </div>
      </div>
    </div>
  );
}
