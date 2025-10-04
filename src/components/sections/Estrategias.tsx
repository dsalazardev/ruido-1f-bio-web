import FadeInSection from "@/components/utils/FadeInSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { strategiesContent } from "@/lib/content";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const EstrategiasSection = ({ setSectionRef, onImageClick, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    const chopperDiagram = PlaceHolderImages.find(p => p.id === 'chopper-diagram');
    return (
        <section
            id="estrategias"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{strategiesContent.title}</h2>
                    <Card className="max-w-5xl mx-auto shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-center">Métodos de Mitigación</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Accordion type="single" collapsible defaultValue="hardware" className="w-full">
                                <AccordionItem value="hardware">
                                    <AccordionTrigger className="font-semibold text-lg">{strategiesContent.hardware.title}</AccordionTrigger>
                                    <AccordionContent>
                                        <div className="grid md:grid-cols-2 gap-6 items-center pt-4">
                                            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                                {strategiesContent.hardware.points.map((point, index) => (
                                                    <li key={index} dangerouslySetInnerHTML={{ __html: point }} />
                                                ))}
                                            </ul>
                                            <div className="w-full h-48 bg-muted flex items-center justify-center rounded-lg p-4 cursor-pointer" onClick={() => onImageClick('chopper-diagram')}>
                                                {chopperDiagram && 
                                                    <Image 
                                                        src={chopperDiagram.imageUrl} 
                                                        alt={chopperDiagram.description} 
                                                        width={400} 
                                                        height={200}
                                                        data-ai-hint={chopperDiagram.imageHint}
                                                        className="object-cover rounded-md"
                                                    />
                                                }
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="clasicos">
                                    <AccordionTrigger className="font-semibold text-lg">{strategiesContent.classic.title}</AccordionTrigger>
                                    <AccordionContent>
                                        <div className="grid md:grid-cols-2 gap-8 pt-4">
                                            {strategiesContent.classic.methods.map((method, index) => (
                                                <div key={index}>
                                                    <h4 className="font-semibold text-foreground">{method.name}</h4>
                                                    <p className="text-sm text-muted-foreground mb-2">{method.desc}</p>
                                                    <p className="text-sm text-destructive">{method.disadvantage}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="avanzados">
                                    <AccordionTrigger className="font-semibold text-lg">{strategiesContent.advanced.title}</AccordionTrigger>
                                    <AccordionContent>
                                        <div className="space-y-4 pt-4">
                                            {strategiesContent.advanced.methods.map((method, index) => (
                                                 <Card key={index} className="bg-muted/50">
                                                    <CardHeader className="p-4">
                                                        <CardTitle className="text-base">{method.name}</CardTitle>
                                                        <p className="text-sm text-muted-foreground pt-2">{method.desc}</p>
                                                     </CardHeader>
                                                 </Card>
                                            ))}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </CardContent>
                    </Card>
                </div>
            </FadeInSection>
        </section>
    );
};

export default EstrategiasSection;
