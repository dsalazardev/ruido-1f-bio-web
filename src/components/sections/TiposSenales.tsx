import FadeInSection from "@/components/utils/FadeInSection";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { signalTypesContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const TiposSenalesSection = ({ setSectionRef, className }: { setSectionRef: (el: HTMLElement | null) => void; onImageClick: (src: string) => void; className?: string; }) => {
    return (
        <section
            id="tipos-senales"
            ref={setSectionRef}
            className={cn("w-full min-h-screen flex flex-col justify-center", className)}
        >
            <FadeInSection>
                <div className="container mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">{signalTypesContent.title}</h2>
                    <Card className="max-w-5xl mx-auto shadow-lg">
                        <CardContent className="p-8">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        {signalTypesContent.headers.map((header) => (
                                            <TableHead key={header} className="text-lg font-bold">{header}</TableHead>
                                        ))}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {signalTypesContent.signals.map((signal) => (
                                        <TableRow key={signal.name}>
                                            <TableCell className="font-semibold">{signal.name}</TableCell>
                                            <TableCell>{signal.origin}</TableCell>
                                            <TableCell>{signal.relevance}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </FadeInSection>
        </section>
    );
};

export default TiposSenalesSection;
