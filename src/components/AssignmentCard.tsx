import { Maximize2, Minimize2, Hourglass, Feather, Heart, Flame, Sparkles, Venus, Mars, VenusAndMars } from "lucide-react";
import { Assignment, Intensity, Sex } from "../types";
import { cn } from "@/lib/utils";
import Markdown from "react-markdown";
import { CardContainer } from "./CardContainer";

interface AssignmentCardProps {
  assignment: Assignment;
  onToggleFullscreen?: () => void;
  isFullscreen?: boolean;
}

export function AssignmentCard({ assignment, onToggleFullscreen, isFullscreen }: AssignmentCardProps) {
  const getIntensityLabel = () => {
    switch (assignment.intensity) {
      case Intensity.TENDER: return "Teder";
      case Intensity.INTIMATE: return "Intiem";
      case Intensity.FIERY: return "Vurig";
      default: return "";
    }
  };

  const renderIntensityIcon = () => {
    switch (assignment.intensity) {
      case Intensity.TENDER:
        return <Feather className="w-4 h-4 text-blue-500 fill-blue-200" />;
      case Intensity.INTIMATE:
        return (
          <div className="relative flex items-center justify-center">
            <Heart className="w-4 h-4 text-orange-500 fill-orange-200" />
            <Sparkles className="w-2 h-2 text-orange-500 absolute -top-[5px] -right-[5px]" />
          </div>
        );
      case Intensity.FIERY:
        return <Flame className="w-4 h-4 text-red-500 fill-red-200" />;
      default:
        return null;
    }
  };

  const bgClass = (() => {
    const sex = assignment.sex;
    if (sex === Sex.MALE) return "bg-blue-50";
    if (sex === Sex.FEMALE) return "bg-fuchsia-50";
    return "bg-rose-50";
  })();

  const renderGenderBackgroundIcon = () => {
    const sex = assignment.sex;
    let Icon = VenusAndMars;
    if (sex === Sex.MALE) Icon = Mars;
    else if (sex === Sex.FEMALE) Icon = Venus;

    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <Icon className="w-[45%] h-auto max-h-[80%] text-white opacity-100" strokeWidth={1} />
      </div>
    );
  };

  const formatDuration = (seconds: number) => {
    if (seconds % 60 === 0) {
      return `${seconds / 60} min.`;
    }
    return `${seconds} sec.`;
  };

  const timeString = (() => {
    const min = assignment.minimumDuration;
    const max = assignment.maximumDuration;
    if (min !== null && max !== null) return `${formatDuration(min)} - ${formatDuration(max)}`;
    if (min !== null) return `> ${formatDuration(min)}`;
    if (max !== null) return `<= ${formatDuration(max)}`;
    return null;
  })();

  const showTime = timeString !== null;

  const hourglassColor = (() => {
    if (assignment.minimumDuration && assignment.minimumDuration >= 180) return "text-red-500";
    if (assignment.maximumDuration && assignment.maximumDuration >= 180) return "text-red-500";
    if (assignment.minimumDuration && assignment.minimumDuration >= 30) return "text-blue-500";
    return "text-gray-400";
  })();

  return (
    <CardContainer className={cn("border border-gray-200 relative flip-safe", bgClass)}>
      <style>{`
        .flip-safe * {
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }
      `}</style>
      
      {/* Top white strip */}
      <div className={cn("h-4 w-full relative z-10", bgClass)} />

      {/* Black strip */}
      <div className="bg-black text-white px-4 py-2 flex items-center justify-between min-h-[40px] relative z-10 w-full">
        {/* Left: Intensity */}
        <div className="flex items-center gap-2 flex-1">
          {renderIntensityIcon()}
          <span className="text-xs font-medium uppercase tracking-wider">
            {getIntensityLabel()}
          </span>
        </div>

        {/* Middle: Gender + Number */}
        <div className="flex items-center justify-center gap-2 flex-shrink-0">
          {(() => {
            const sex = assignment.sex;
            if (sex === Sex.MALE) return <Mars className="w-4 h-4 text-white fill-blue-200" />;
            if (sex === Sex.FEMALE) return <Venus className="w-4 h-4 text-white fill-fuchsia-200" />;
            return <VenusAndMars className="w-4 h-4 text-white fill-rose-200" />;
          })()}
          <div className="text-[10px] font-mono opacity-70">
            #{assignment.number.toString().padStart(3, '0')}
          </div>
        </div>

        {/* Right: Time constraint */}
        <div className="flex items-center gap-2 flex-1 justify-end">
          {showTime && (
            <>
              <span className="text-[10px] font-medium uppercase">
                {timeString}
              </span>
              <Hourglass className={cn("w-3 h-3", hourglassColor)} />
            </>
          )}
          {onToggleFullscreen && (
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleFullscreen(); }}
              className="ml-2 hover:text-white/80 transition-colors cursor-pointer p-0.5 rounded-sm focus:outline-none focus:ring-1 focus:ring-white/50"
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className={cn("flex-1 flex flex-col min-h-0 relative", bgClass)}>
        {renderGenderBackgroundIcon()}
        
        {/* Hero Image */}
        {assignment.hasImage && (
          <div className={cn(
            "w-full relative z-10 flex-none bg-transparent flex flex-col justify-end items-center",
            isFullscreen ? "h-[50%]" : "flex-1 min-h-[4rem]"
          )}>
            <img 
              src={assignment.image || `/assignments/${assignment.sex}-${assignment.number}.svg`}
              alt="Visual"
              className={cn(
                "object-contain drop-shadow-sm",
                isFullscreen 
                  ? "min-w-[66.666%] max-w-full h-full p-4 sm:p-6" 
                  : "w-full max-h-full p-2 sm:p-4 mt-auto mb-0"
              )}
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        <div 
          className={cn(
            "w-full flex-none overflow-hidden relative z-10",
            isFullscreen ? "px-8 py-6 flex-1 overflow-y-auto" : "px-4 sm:px-6 pb-4 sm:pb-6 pt-2 mt-auto"
          )}
          style={isFullscreen ? { scrollbarWidth: 'none', msOverflowStyle: 'none' } : undefined}
        >
          {isFullscreen && (
            <style>{`
              .overflow-y-auto::-webkit-scrollbar {
                display: none;
              }
            `}</style>
          )}
          <div className={cn(
            "flex flex-col text-gray-900 font-medium leading-relaxed space-y-4 text-justify pb-2 [&>ul]:list-disc [&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-5 [&_strong]:font-bold [&_em]:italic [&_ul>li]:mb-1",
            isFullscreen 
              ? `${assignment.hasImage ? "justify-start" : "justify-center"} min-h-full text-xl sm:text-2xl md:text-3xl` 
              : "justify-start mb-auto text-[13px] sm:text-[14px] leading-snug tracking-tight"
          )}>
            <Markdown>{assignment.description}</Markdown>
          </div>
        </div>
      </div>
      
      {/* Bottom white strip for symmetry */}
      <div className={cn("h-4 w-full relative z-10", bgClass)} />
    </CardContainer>
  );
}
