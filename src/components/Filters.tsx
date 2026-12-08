import { Filter, Layers, Sparkles, Flame, RefreshCw, Feather, Heart, VenusAndMars, Mars, Venus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { i18n } from "../i18n";
import { Sex, Intensity, FilterOption } from "../types";

interface FiltersProps {
  selectedGender: Sex | FilterOption;
  setSelectedGender: (value: Sex | FilterOption) => void;
  selectedIntensity: Intensity | FilterOption;
  setSelectedIntensity: (value: Intensity | FilterOption) => void;
  isShuffling: boolean;
  hasAssignments: boolean;
  onPickRandom: () => void;
  hasCurrentAssignment: boolean;
}

export const HeartWithSparkles = ({ className, heartClassName }: { className?: string, heartClassName?: string }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <Heart className={`w-5 h-5 ${heartClassName || ''}`} />
    <Sparkles className="w-2.5 h-2.5 absolute -top-1 -right-1" />
  </div>
);

export function Filters({
  selectedGender,
  setSelectedGender,
  selectedIntensity,
  setSelectedIntensity,
  isShuffling,
  hasAssignments,
  onPickRandom,
  hasCurrentAssignment,
}: FiltersProps) {
  return (
    <div className="relative z-20 space-y-6 mb-5 sm:mb-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center gap-2 mb-2 text-gray-400">
        <Filter className="w-4 h-4" />
        <span className="text-xs font-semibold uppercase tracking-wider">{i18n.filters.title}</span>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <div className="space-y-3">
          <Label className="text-xs text-gray-500 flex items-center justify-center uppercase tracking-wider">{i18n.filters.forWho}</Label>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedGender(FilterOption.ALL)}
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                selectedGender === FilterOption.ALL 
                  ? "bg-rose-50 border-rose-200 text-rose-700 shadow-sm"
                  : "bg-white border-gray-100 text-gray-400 hover:bg-gray-50"
              }`}
            >
              <VenusAndMars className={`w-5 h-5 mb-1 ${selectedGender === FilterOption.ALL ? "fill-rose-200" : ""}`} />
              <span className="text-xs font-medium">{i18n.filters.gender.any}</span>
            </button>
            <button
              onClick={() => setSelectedGender(Sex.MALE)}
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                selectedGender === Sex.MALE 
                  ? "bg-blue-50 border-blue-200 text-blue-700 shadow-sm"
                  : "bg-white border-gray-100 text-gray-400 hover:bg-gray-50"
              }`}
            >
              <Mars className={`w-5 h-5 mb-1 ${selectedGender === Sex.MALE ? "fill-blue-200" : ""}`} />
              <span className="text-xs font-medium">{i18n.filters.gender.male}</span>
            </button>
            <button
              onClick={() => setSelectedGender(Sex.FEMALE)}
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                selectedGender === Sex.FEMALE 
                  ? "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700 shadow-sm"
                  : "bg-white border-gray-100 text-gray-400 hover:bg-gray-50"
              }`}
            >
              <Venus className={`w-5 h-5 mb-1 ${selectedGender === Sex.FEMALE ? "fill-fuchsia-200" : ""}`} />
              <span className="text-xs font-medium">{i18n.filters.gender.female}</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-xs text-gray-500 flex items-center justify-center uppercase tracking-wider">{i18n.filters.intensityTitle}</Label>
          <div className="grid grid-cols-4 gap-2">
            <button
              onClick={() => setSelectedIntensity(FilterOption.ALL)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${
                selectedIntensity === FilterOption.ALL 
                  ? "bg-gray-100 border-gray-300 text-gray-800 shadow-sm"
                  : "bg-white border-gray-100 text-gray-400 hover:bg-gray-50"
              }`}
            >
              <Layers className="w-5 h-5 mb-1" />
              <span className="text-[10px] font-medium uppercase tracking-wider">{i18n.filters.intensity.any}</span>
            </button>
            <button
              onClick={() => setSelectedIntensity(Intensity.TENDER)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${
                selectedIntensity === Intensity.TENDER 
                  ? "bg-blue-50 border-blue-200 text-blue-700 shadow-sm"
                  : "bg-white border-gray-100 text-gray-400 hover:bg-gray-50"
              }`}
            >
              <Feather className={`w-5 h-5 mb-1 ${selectedIntensity === Intensity.TENDER ? "text-blue-500 fill-blue-200" : ""}`} />
              <span className="text-[10px] font-medium uppercase tracking-wider">{i18n.filters.intensity.tender}</span>
            </button>
            <button
              onClick={() => setSelectedIntensity(Intensity.INTIMATE)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${
                selectedIntensity === Intensity.INTIMATE 
                  ? "bg-orange-50 border-orange-200 text-orange-700 shadow-sm"
                  : "bg-white border-gray-100 text-gray-400 hover:bg-gray-50"
              }`}
            >
              <HeartWithSparkles 
                className={`mb-1 ${selectedIntensity === Intensity.INTIMATE ? "text-orange-500" : ""}`}
                heartClassName={selectedIntensity === Intensity.INTIMATE ? "fill-orange-200" : ""}
              />
              <span className="text-[10px] font-medium uppercase tracking-wider">{i18n.filters.intensity.intimate}</span>
            </button>
            <button
              onClick={() => setSelectedIntensity(Intensity.FIERY)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all ${
                selectedIntensity === Intensity.FIERY 
                  ? "bg-red-50 border-red-200 text-red-700 shadow-sm"
                  : "bg-white border-gray-100 text-gray-400 hover:bg-gray-50"
              }`}
            >
              <Flame className={`w-5 h-5 mb-1 ${selectedIntensity === Intensity.FIERY ? "text-red-500 fill-red-200" : ""}`} />
              <span className="text-[10px] font-medium uppercase tracking-wider">{i18n.filters.intensity.fiery}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
