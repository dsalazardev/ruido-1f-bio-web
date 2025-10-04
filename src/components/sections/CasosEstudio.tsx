"use client";
import { useState } from "react";
import FadeInSection from "@/components/utils/FadeInSection";
import CaseStudyChart from "@/components/charts/CaseStudyChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { caseStudiesContent } from "@/lib/content";

type CaseKey = keyof typeof caseStudiesContent.cases;

const caseTabs: { id: CaseKey; label: string }[] = [
    { id: "ecg", label: "ECG" },
    { id: "eeg", label: "EEG" },
    { id: "emg", label: "EMG" },
];

const CasosEstudioSection = ({ setSectionRef, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    const [activeCase, setActiveCase] = useState<CaseKey>("ecg");

    return (
        <section
            id="casos-estudio"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        {caseStudiesContent.title}
                    </h2>
                    <Card className="shadow-lg">
                        <CardHeader>
                            <div className="flex justify-center mb-4 space-x-2 md:space-x-4">
                                {caseTabs.map((tab) => (
                                    <Button
                                        key={tab.id}
                                        onClick={() => setActiveCase(tab.id)}
                                        variant={activeCase === tab.id ? "default" : "secondary"}
                                        className="rounded-full"
                                    >
                                        {tab.label}
                                    </Button>
                                ))}
                            </div>
                            <p className="text-muted-foreground text-center max-w-2xl mx-auto pt-4"
                                dangerouslySetInnerHTML={{ __html: caseStudiesContent.cases[activeCase].desc }}
                            />
                        </CardHeader>
                        <CardContent>
                            <CaseStudyChart activeCase={activeCase} />
                        </CardContent>
                    </Card>
                </div>
            </FadeInSection>
        </section>
    );
};

export default CasosEstudioSection;
