import FadeInSection from "@/components/utils/FadeInSection";
import PsdChart from "@/components/charts/PsdChart";
import MathJaxWrapper from "@/components/utils/MathJaxWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { noise1fContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const Ruido1fSection = ({ setSectionRef, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    return (
        <section
            id="ruido-1f"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{noise1fContent.title}</h2>
                    <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                        <Card className="shadow-xl">
                            <CardContent className="p-4">
                                <PsdChart />
                            </CardContent>
                        </Card>
                        <div className="space-y-6">
                            {noise1fContent.definitions.map((def, index) => (
                                <Card key={index} className="shadow-md">
                                    <CardHeader>
                                        <CardTitle className="text-lg">{def.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p>
                                            {def.text}
                                            {def.formula && (
                                                <MathJaxWrapper content={`${def.formula}${def.textAfter || ''}`} />
                                            )}
                                            {!def.formula && def.textAfter}
                                        </p>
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

export default Ruido1fSection;
