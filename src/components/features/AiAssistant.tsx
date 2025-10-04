"use client";

import { useState } from "react";
import {
  AlignLeft,
  BrainCircuit,
  FileQuestion,
  HelpCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { summarizeContent } from "@/ai/flows/summarize-content";
import { explainConcept } from "@/ai/flows/explain-concept";
import { generateQuiz } from "@/ai/flows/generate-quiz";
import { cn } from "@/lib/utils";

interface AiAssistantProps {
  pageContent: string;
  isPresentationMode: boolean;
  onStartPresentation: () => void;
}

type View = "options" | "explainInput" | "loading" | "result";

export default function AiAssistant({ pageContent, isPresentationMode }: AiAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<View>("options");
  const [result, setResult] = useState<string>("");
  const [concept, setConcept] = useState("");
  const [error, setError] = useState<string | null>(null);

  const resetModal = () => {
    setView("options");
    setResult("");
    setConcept("");
    setError(null);
  };
  
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      resetModal();
    }
    setIsOpen(open);
  }

  const handleSummarize = async () => {
    setView("loading");
    try {
      const response = await summarizeContent({ pageContent });
      setResult(response.summary);
      setView("result");
    } catch (e) {
      setError("Failed to get summary. Please try again.");
      setView("result");
    }
  };

  const handleGenerateQuiz = async () => {
    setView("loading");
    try {
      const response = await generateQuiz({ pageContent });
      setResult(response);
      setView("result");
    } catch (e) {
      setError("Failed to generate quiz. Please try again.");
      setView("result");
    }
  };

  const handleExplain = async () => {
    if (!concept.trim()) {
      setError("Please enter a concept to explain.");
      return;
    }
    setError(null);
    setView("loading");
    try {
      const response = await explainConcept({ pageContent, concept });
      setResult(response.explanation);
      setView("result");
    } catch (e) {
      setError("Failed to get explanation. Please try again.");
      setView("result");
    }
  };

  const renderContent = () => {
    switch (view) {
      case "loading":
        return (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-2 text-muted-foreground">
              Procesando, por favor espera...
            </p>
          </div>
        );
      case "result":
        return (
          <div
            className="prose prose-sm sm:prose-base max-w-none text-foreground"
            dangerouslySetInnerHTML={{
              __html: error ? `<p class="text-destructive">${error}</p>` : result.replace(/\n/g, '<br />'),
            }}
          />
        );
      case "explainInput":
        return (
          <div className="space-y-4">
            <p className="text-muted-foreground">
              Escribe un concepto que te gustaría entender mejor.
            </p>
            <Input
              type="text"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="Ej: 'Filtro Pasa-Alto'"
              onKeyDown={(e) => e.key === 'Enter' && handleExplain()}
            />
            <Button onClick={handleExplain} className="w-full">
              Obtener Explicación
            </Button>
          </div>
        );
      default: // options
        return (
          <div className="space-y-4">
            <p className="text-muted-foreground">
              ¿Cómo puedo ayudarte a entender mejor este contenido?
            </p>
            <Button
              onClick={handleSummarize}
              className="w-full justify-start"
              variant="outline"
            >
              <AlignLeft className="mr-2 h-5 w-5" />
              Resumir Contenido
            </Button>
            <Button
              onClick={() => setView("explainInput")}
              className="w-full justify-start"
              variant="outline"
            >
              <HelpCircle className="mr-2 h-5 w-5" />
              Explicar un Concepto
            </Button>
            <Button
              onClick={handleGenerateQuiz}
              className="w-full justify-start"
              variant="outline"
            >
              <FileQuestion className="mr-2 h-5 w-5" />
              Generar Preguntas
            </Button>
          </div>
        );
    }
  };

  return (
    <>
      <Button
        id="ai-assistant-button"
        size="icon"
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-5 right-5 z-40 h-14 w-14 rounded-full shadow-lg transition transform hover:scale-110",
          { hidden: isPresentationMode }
        )}
      >
        <BrainCircuit className="h-6 w-6" />
        <span className="sr-only">Asistente de Contenido</span>
      </Button>
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="text-primary" />
              Asistente de Contenido
            </DialogTitle>
          </DialogHeader>
          <div className="flex-grow overflow-y-auto p-1 pr-6">
            {renderContent()}
          </div>
          <DialogFooter className="mt-4">
            {view !== "options" && (
              <Button onClick={resetModal} variant="ghost">
                Volver
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
