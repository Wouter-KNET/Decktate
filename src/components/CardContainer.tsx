import { ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CardContainerProps {
  children: ReactNode;
  className?: string;
  isShuffling?: boolean;
}

export function CardContainer({ children, className, isShuffling }: CardContainerProps) {
  const [showShadow, setShowShadow] = useState(false);
  
  useEffect(() => {
    if (!isShuffling) {
      // Use a tiny delay to ensure transition runs after mount
      const t = setTimeout(() => setShowShadow(true), 50);
      return () => clearTimeout(t);
    } else {
      setShowShadow(false);
    }
  }, [isShuffling]);

  return (
    <div 
      className={cn(
        "w-full h-full mx-auto rounded-xl overflow-hidden aspect-[2.5/3.5] flex flex-col transition-shadow duration-500",
        showShadow ? "shadow-2xl" : "shadow-none",
        className
      )}
    >
      {children}
    </div>
  );
}
