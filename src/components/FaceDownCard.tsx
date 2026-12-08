import { CardContainer } from "./CardContainer";
import { ReactNode } from "react";
import { Heart } from "lucide-react";
import { i18n } from "../i18n";

interface FaceDownCardProps {
  children?: ReactNode;
  isShuffling?: boolean;
}

export function FaceDownCard({ children, isShuffling }: FaceDownCardProps) {
  return (
    <CardContainer isShuffling={isShuffling} className="bg-[#130b0e] border border-[#2a1720] items-center justify-center relative bg-[url('https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center flip-safe">
      <style>{`
        .flip-safe * {
          -webkit-backface-visibility: hidden;
          backface-visibility: hidden;
        }
      `}</style>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />
      
      {/* Decorative golden/rose borders */}
      <div className="absolute inset-3 border border-[#b26880] opacity-30 rounded-lg pointer-events-none" />
      <div className="absolute inset-4 border border-[#b26880] opacity-20 rounded-lg pointer-events-none" />
      
      {children || (
        <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center drop-shadow-xl">
          <Heart className="w-10 h-10 text-[#d48da6] mb-8" fill="currentColor" strokeWidth={1} />
          <h2 className="text-[#ecd6df] text-base font-medium tracking-[0.25em] uppercase mb-1">
            {i18n.intro.titlePart1}
          </h2>
          <h2 className="text-[#d8b0c0] text-sm tracking-[0.3em] font-light uppercase">
            {i18n.intro.titlePart2}
          </h2>
          <div className="w-8 h-px bg-[#b26880]/50 mt-10" />
        </div>
      )}
    </CardContainer>
  );
}
