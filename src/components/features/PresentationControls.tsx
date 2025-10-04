"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PresentationControlsProps {
  isPresentationMode: boolean;
  onPrev: () => void;
  onNext: () => void;
  onExit: () => void;
  isFirstSection: boolean;
  isLastSection: boolean;
}

export default function PresentationControls({
  isPresentationMode,
  onPrev,
  onNext,
  onExit,
  isFirstSection,
  isLastSection,
}: PresentationControlsProps) {
  if (!isPresentationMode) {
    return null;
  }

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-50 flex items-center gap-2",
        !isPresentationMode && "hidden"
      )}
    >
      <Button
        variant="secondary"
        size="icon"
        onClick={onPrev}
        disabled={isFirstSection}
        className="rounded-full shadow-lg"
        aria-label="Previous Section"
      >
        <ArrowLeft className="h-5 w-5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        onClick={onNext}
        disabled={isLastSection}
        className="rounded-full shadow-lg"
        aria-label="Next Section"
      >
        <ArrowRight className="h-5 w-5" />
      </Button>
      <Button
        variant="destructive"
        size="icon"
        onClick={onExit}
        className="rounded-full shadow-lg"
        aria-label="Exit Presentation Mode"
      >
        <X className="h-5 w-5" />
      </Button>
    </div>
  );
}
