import { DownloadCloud, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import FadeInSection from "@/components/utils/FadeInSection";
import { homeContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const HomeSection = ({ setSectionRef, onStartPresentation, className }: { setSectionRef: (el: HTMLElement | null) => void; onStartPresentation?: () => void; onImageClick: (src: string) => void; className?: string; }) => {
    return (
        <section
            id="home"
            ref={setSectionRef}
            className={cn("min-h-screen flex items-center justify-center bg-background pt-16 w-full", className)}
        >
            <FadeInSection>
                <div className="text-center p-8">
                    <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 font-headline">
                        {homeContent.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-primary mb-8 font-headline">
                        {homeContent.subtitle}
                    </p>
                    <div className="text-muted-foreground">
                        <p className="font-medium">{homeContent.authors}</p>
                        <p>{homeContent.date}</p>
                        <p className="mt-2 text-sm">{homeContent.course}</p>
                    </div>
                    <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-4">
                        <Button asChild size="lg">
                            <a href={homeContent.reportLink} target="_blank" rel="noopener noreferrer">
                                <DownloadCloud />
                                {homeContent.downloadButton}
                            </a>
                        </Button>
                        {onStartPresentation && (
                            <Button
                                variant="secondary"
                                size="lg"
                                onClick={onStartPresentation}
                            >
                                <PlayCircle />
                                {homeContent.presentationButton}
                            </Button>
                        )}
                    </div>
                </div>
            </FadeInSection>
        </section>
    );
};

export default HomeSection;
