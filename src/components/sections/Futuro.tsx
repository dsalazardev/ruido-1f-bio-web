import { BrainCircuit, FileSignature } from "lucide-react";
import FadeInSection from "@/components/utils/FadeInSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { futureContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons = {
  "Machine Learning": <BrainCircuit className="text-accent w-10 h-10" />,
  "Caracterización del Ruido": <FileSignature className="text-primary w-10 h-10" />,
};
type IconKey = keyof typeof icons;


const FuturoSection = ({ setSectionRef, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    return (
        <section
            id="futuro"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{futureContent.title}</h2>
                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                        {futureContent.perspectives.map((perspective) => (
                            <Card key={perspective.title} className="shadow-lg">
                                <CardHeader>
                                    <div className="flex items-center gap-4 mb-4">
                                        {icons[perspective.title as IconKey]}
                                        <CardTitle>{perspective.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{perspective.text}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </FadeInSection>
        </section>
    );
};

export default FuturoSection;
