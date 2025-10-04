"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { fullPageText } from "@/lib/content";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// Layout Components
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Section Components
import HomeSection from "@/components/sections/Home";
import IntroduccionSection from "@/components/sections/Introduccion";
import TiposSenalesSection from "@/components/sections/TiposSenales";
import Ruido1fSection from "@/components/sections/Ruido1f";
import OrigenSection from "@/components/sections/Origen";
import ImpactoSection from "@/components/sections/Impacto";
import EstrategiasSection from "@/components/sections/Estrategias";
import CasosEstudioSection from "@/components/sections/CasosEstudio";
import ConclusionesSection from "@/components/sections/Conclusiones";
import FuturoSection from "@/components/sections/Futuro";

// Feature Components
import AiAssistant from "@/components/features/AiAssistant";
import PresentationControls from "@/components/features/PresentationControls";

type Section = {
  id: string;
  component: React.FC<{
    setSectionRef: (el: HTMLElement | null) => void;
    onImageClick: (src: string) => void;
    onStartPresentation?: () => void;
    className?: string;
  }>;
};

export default function Home() {
  const [isPresentationMode, setIsPresentationMode] = useState(false);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]).current;
  const presentationContainerRef = useRef<HTMLDivElement>(null);

  const [modalImage, setModalImage] = useState<string | null>(null);

  const setSectionRef = (el: HTMLElement | null, index: number) => {
    sectionRefs[index] = el;
  };
  
  const sections: Section[] = [
    { id: "home", component: HomeSection },
    { id: "introduccion", component: IntroduccionSection },
    { id: "tipos-senales", component: TiposSenalesSection },
    { id: "ruido-1f", component: Ruido1fSection },
    { id: "origen-ruido", component: OrigenSection },
    { id: "impacto", component: ImpactoSection },
    { id: "estrategias", component: EstrategiasSection },
    { id: "casos-estudio", component: CasosEstudioSection },
    { id: "conclusiones", component: ConclusionesSection },
    { id: "futuro", component: FuturoSection },
  ];

  const handleStartPresentation = () => {
    setIsPresentationMode(true);
    setCurrentSectionIndex(0);
    setTimeout(() => {
       if (presentationContainerRef.current) {
        presentationContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
      sectionRefs[0]?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleExitPresentation = () => {
    setIsPresentationMode(false);
    document.body.style.overflow = "auto";
    const homeSection = document.getElementById('home');
    if (homeSection) {
        window.scrollTo({ top: homeSection.offsetTop, behavior: "smooth" });
    }
  };

  const updatePresentationView = useCallback((index: number) => {
    const targetSection = sectionRefs[index];
    if (targetSection && presentationContainerRef.current) {
        const top = targetSection.offsetTop;
        presentationContainerRef.current.scrollTo({
            top: top,
            behavior: 'smooth',
        });
    }
  }, [sectionRefs]);

  const handleNextSection = () => {
    if (currentSectionIndex < sections.length - 1) {
      const newIndex = currentSectionIndex + 1;
      setCurrentSectionIndex(newIndex);
      updatePresentationView(newIndex);
    }
  };

  const handlePrevSection = () => {
    if (currentSectionIndex > 0) {
      const newIndex = currentSectionIndex - 1;
      setCurrentSectionIndex(newIndex);
      updatePresentationView(newIndex);
    }
  };

  useEffect(() => {
    if (isPresentationMode) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isPresentationMode]);

  useEffect(() => {
    const handleScroll = () => {
      if (!isPresentationMode || !presentationContainerRef.current) return;
      
      const container = presentationContainerRef.current;
      const scrollPosition = container.scrollTop;
      const windowHeight = container.clientHeight;

      const newCurrentSectionIndex = sectionRefs.findIndex(ref => {
          if (!ref) return false;
          const { offsetTop, offsetHeight } = ref;
          return scrollPosition >= offsetTop - windowHeight / 2 && scrollPosition < offsetTop + offsetHeight - windowHeight / 2;
      });

      if (newCurrentSectionIndex !== -1 && newCurrentSectionIndex !== currentSectionIndex) {
          setCurrentSectionIndex(newCurrentSectionIndex);
      }
    };

    const container = presentationContainerRef.current;
    if (isPresentationMode && container) {
      container.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isPresentationMode, sectionRefs, currentSectionIndex]);
  
  const handleImageClick = (src: string) => {
    const foundImage = PlaceHolderImages.find(p => p.id === src);
    if (foundImage) {
      setModalImage(foundImage.imageUrl);
    }
  };

  return (
    <div className={cn("flex flex-col min-h-screen", { 'presentation-mode-active': isPresentationMode })}>
      <Header isPresentationMode={isPresentationMode} />

      <div
        ref={presentationContainerRef}
        className={cn({ "presentation-container": isPresentationMode })}
      >
        <main
          className={cn(
            "container mx-auto px-6 py-12 md:py-24 space-y-20 md:space-y-32",
            { "p-0 m-0 max-w-none space-y-0": isPresentationMode }
          )}
        >
          {sections.map(({ id, component: Component }, index) => (
            <Component
              key={id}
              setSectionRef={(el) => setSectionRef(el, index)}
              onImageClick={handleImageClick}
              {...(id === "home" && { onStartPresentation: handleStartPresentation })}
              className={cn({
                "presentation-section": isPresentationMode,
                "active": isPresentationMode && index === currentSectionIndex
              })}
            />
          ))}
        </main>
        
        {!isPresentationMode && <Footer />}
      </div>

      <AiAssistant
        pageContent={fullPageText}
        isPresentationMode={isPresentationMode}
        onStartPresentation={handleStartPresentation}
      />

      <PresentationControls
        isPresentationMode={isPresentationMode}
        onPrev={handlePrevSection}
        onNext={handleNextSection}
        onExit={handleExitPresentation}
        isFirstSection={currentSectionIndex === 0}
        isLastSection={currentSectionIndex === sections.length - 1}
      />
      
      <Dialog open={!!modalImage} onOpenChange={() => setModalImage(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] p-0 bg-transparent border-0">
           <DialogTitle className="sr-only">Imagen Ampliada</DialogTitle>
          {modalImage && (
            <Image
              src={modalImage}
              alt="Imagen ampliada"
              width={1200}
              height={800}
              className="object-contain w-full h-full rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
