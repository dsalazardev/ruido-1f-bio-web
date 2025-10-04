import Image from "next/image";
import { AlertTriangle, ClipboardX, ShieldAlert } from "lucide-react";
import FadeInSection from "@/components/utils/FadeInSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { impactContent } from "@/lib/content";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const icons = {
  "Diagnósticos Erróneos": <AlertTriangle className="mx-auto w-12 h-12 text-red-500 mb-4" />,
  "Tratamientos Inadecuados": <ClipboardX className="mx-auto w-12 h-12 text-yellow-500 mb-4" />,
  "Ambigüedad e Incertidumbre": <ShieldAlert className="mx-auto w-12 h-12 text-blue-500 mb-4" />,
};
type IconKey = keyof typeof icons;

const ImpactoSection = ({ setSectionRef, onImageClick, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    const ecgClean = PlaceHolderImages.find(p => p.id === 'ecg-clean');
    const ecgNoise = PlaceHolderImages.find(p => p.id === 'ecg-noise');

    return (
        <section
            id="impacto"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{impactContent.title}</h2>
                    <div className="max-w-6xl mx-auto">
                        <Card className="shadow-lg mb-12">
                            <CardHeader>
                                <CardTitle className="text-xl font-bold mb-4">{impactContent.corruption.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <p><strong>{impactContent.corruption.morphology.title}:</strong> {impactContent.corruption.morphology.text}</p>
                                    <p><strong>{impactContent.corruption.features.title}:</strong> {impactContent.corruption.features.text}</p>
                                </div>
                                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="text-center p-4 border rounded-lg cursor-pointer hover:shadow-md transition" onClick={() => onImageClick('ecg-clean')}>
                                        {ecgClean && <Image src={ecgClean.imageUrl} alt={ecgClean.description} width={600} height={400} className="w-full h-48 object-cover bg-muted rounded-lg" data-ai-hint={ecgClean.imageHint} />}
                                        <p className="mt-2 font-semibold text-green-600">{impactContent.images.clean}</p>
                                    </div>
                                    <div className="text-center p-4 border rounded-lg cursor-pointer hover:shadow-md transition" onClick={() => onImageClick('ecg-noise')}>
                                        {ecgNoise && <Image src={ecgNoise.imageUrl} alt={ecgNoise.description} width={600} height={400} className="w-full h-48 object-cover bg-muted rounded-lg" data-ai-hint={ecgNoise.imageHint} />}
                                        <p className="mt-2 font-semibold text-red-600">{impactContent.images.corrupt}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="grid md:grid-cols-3 gap-6 text-center">
                            {impactContent.consequences.map((consequence) => (
                                <Card key={consequence.title} className={`${consequence.color} shadow-md`}>
                                    <CardContent className="p-6">
                                        {icons[consequence.title as IconKey]}
                                        <h4 className="font-bold">{consequence.title}</h4>
                                        <p className="text-sm text-muted-foreground">{consequence.text}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </FadeInSection>
        </section>
    );
};

export default ImpactoSection;
