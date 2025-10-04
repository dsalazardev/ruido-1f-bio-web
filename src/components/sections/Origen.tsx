import { Cpu, HeartPulse } from "lucide-react";
import FadeInSection from "@/components/utils/FadeInSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { originContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons = {
  electronic: <Cpu className="text-accent w-10 h-10" />,
  biological: <HeartPulse className="text-primary w-10 h-10" />,
};

const OrigenSection = ({ setSectionRef, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    return (
        <section
            id="origen-ruido"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{originContent.title}</h2>
                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                        {originContent.sources.map((source) => (
                            <Card key={source.title} className={`shadow-lg border-t-4 ${source.borderColor}`}>
                                <CardHeader>
                                    <div className="flex items-center gap-4">
                                        {icons[source.type as keyof typeof icons]}
                                        <CardTitle>{source.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                        {source.points.map((point, index) => (
                                            <li key={index} dangerouslySetInnerHTML={{ __html: point }} />
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </FadeInSection>
        </section>
    );
};

export default OrigenSection;
