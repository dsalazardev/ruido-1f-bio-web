'use server';
/**
 * @fileOverview Generates a quiz based on the content of the page.
 *
 * - generateQuiz - A function that generates a quiz based on the content.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  pageContent: z.string().describe('The content of the page to generate a quiz from.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.string().describe('A quiz generated from the content.');
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `Basado en el siguiente contenido de una página web sobre el análisis de ruido 1/f en señales biomédicas, crea un pequeño quiz de 3 preguntas de opción múltiple para evaluar la comprensión del tema. Proporciona la pregunta, las opciones (a, b, c, d) y, al final, indica claramente cuál es la respuesta correcta para cada pregunta. Las preguntas y respuestas deben estar en español.\n\nContenido:\n{{{pageContent}}}`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
