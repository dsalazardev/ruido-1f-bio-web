import FadeInSection from "@/components/utils/FadeInSection";
import SnrChart from "@/components/charts/SnrChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { introContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const IntroduccionSection = ({ setSectionRef, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    return (
        <section
            id="introduccion"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{introContent.title}</h2>
                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-center">
                        <div className="space-y-4">
                            {introContent.cards.map((card, index) => (
                                <Card key={index} className={`border-l-4 ${card.borderColor} shadow-md`}>
                                    <CardHeader>
                                        <CardTitle className="text-lg">{card.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p>{card.text}</p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                        <Card className="text-center shadow-lg">
                            <CardContent className="p-4">
                                <SnrChart />
                                <p className="mt-4 font-semibold text-primary">{introContent.chart.caption}</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </FadeInSection>
        </section>
    );
};

export default IntroduccionSection;
