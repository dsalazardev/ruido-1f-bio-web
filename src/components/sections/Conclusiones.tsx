import { GitMerge, Layers, ShieldCheck } from "lucide-react";
import FadeInSection from "@/components/utils/FadeInSection";
import { conclusionsContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons = {
  "Doble Naturaleza": <GitMerge className="text-primary w-8 h-8 flex-shrink-0 mt-1" />,
  "Enfoque Jerárquico": <Layers className="text-primary w-8 h-8 flex-shrink-0 mt-1" />,
  "Impacto Crítico": <ShieldCheck className="text-primary w-8 h-8 flex-shrink-0 mt-1" />,
};

type IconKey = keyof typeof icons;

const ConclusionesSection = ({ setSectionRef, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    return (
        <section
            id="conclusiones"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{conclusionsContent.title}</h2>
                    <div className="max-w-4xl mx-auto bg-gray-800 text-white p-8 rounded-xl shadow-2xl">
                        <ul className="space-y-6">
                            {conclusionsContent.points.map((point) => (
                                <li key={point.title} className="flex items-start gap-4">
                                    {icons[point.title as IconKey]}
                                    <div>
                                        <h3 className="font-bold">{point.title}</h3>
                                        <p className="text-gray-300">{point.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </FadeInSection>
        </section>
    );
};

export default ConclusionesSection;
