"use client";

import { useState, useEffect } from "react";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";

// Data generation functions (ported from original JS)
const createDummySignal = (numPoints: number, noiseLevel: number, baselineWander: number) => {
    const signal = [];
    for (let i = 0; i < numPoints; i++) {
        let y = Math.sin(i * 0.1) * 0.5 + Math.sin(i * 0.25) * 0.2;
        y += (Math.random() - 0.5) * noiseLevel;
        y += Math.sin(i * 0.01) * baselineWander;
        if (i % 50 > 40 && i % 50 < 45) y += 1.5; // Spike
        if (i % 50 > 45 && i % 50 < 50) y -= 0.8; // Dip
        signal.push(y);
    }
    return signal;
};

const filterSignal = (signal: number[]) => {
    const movingAverage = (data: number[], windowSize: number) => {
        let res = [];
        for (let i = 0; i < data.length; i++) {
            let sum = 0;
            let count = 0;
            for (let j = -windowSize; j <= windowSize; j++) {
                if (i + j >= 0 && i + j < data.length) {
                    sum += data[i + j];
                    count++;
                }
            }
            res.push(sum / count);
        }
        return res;
    };
    const baseline = movingAverage(signal, 20);
    return signal.map((y, i) => y - baseline[i]);
};

const caseStudyData = {
    ecg: {
        noisy: createDummySignal(200, 0.1, 0.5),
        get clean() { return filterSignal(this.noisy) }
    },
    eeg: {
        noisy: Array.from({ length: 200 }, () => (Math.random() - 0.5) * 0.5 + (Math.random() - 0.5) * Math.pow(Math.random(), -0.5) * 0.1),
        get clean() { return filterSignal(this.noisy) }
    },
    emg: {
        noisy: Array.from({ length: 200 }, (_, i) => (Math.random() - 0.5) * 1.5 + Math.sin(i * 0.02) * 0.8),
        get clean() { return filterSignal(this.noisy) }
    }
};

type CaseKey = keyof typeof caseStudyData;

interface CaseStudyChartProps {
    activeCase: CaseKey;
}

export default function CaseStudyChart({ activeCase }: CaseStudyChartProps) {
    const [isFiltered, setIsFiltered] = useState(false);
    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        const data = isFiltered ? caseStudyData[activeCase].clean : caseStudyData[activeCase].noisy;
        setChartData(data.map((value, index) => ({ name: index, value })));
    }, [activeCase, isFiltered]);
    
    useEffect(() => {
        setIsFiltered(false);
    }, [activeCase]);

    return (
        <div className="w-full">
            <div className="h-[300px] w-full">
                <ResponsiveContainer>
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" hide />
                        <YAxis />
                        <Tooltip
                            contentStyle={{
                                background: "hsl(var(--background))",
                                border: "1px solid hsl(var(--border))",
                                borderRadius: "var(--radius)",
                            }}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="value"
                            name={isFiltered ? "Señal Filtrada" : "Señal Original"}
                            stroke={isFiltered ? "hsl(var(--primary))" : "#DC2626"}
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <div className="text-center mt-4">
                <Button onClick={() => setIsFiltered(!isFiltered)} variant={isFiltered ? "secondary" : "default"}>
                    {isFiltered ? 'Mostrar Original' : 'Aplicar Filtro'}
                </Button>
            </div>
        </div>
    );
}
