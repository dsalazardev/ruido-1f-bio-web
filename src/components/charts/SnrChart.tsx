"use client";

import { Line, LineChart, Tooltip, Legend, ResponsiveContainer } from "recharts";

const createDummySignal = (numPoints: number, noiseLevel: number, baselineWander: number) => {
    const signal = [];
    for (let i = 0; i < numPoints; i++) {
        let y = Math.sin(i * 0.1) * 0.5 + Math.sin(i * 0.25) * 0.2;
        y += (Math.random() - 0.5) * noiseLevel;
        y += Math.sin(i * 0.01) * baselineWander;
        if (i % 50 > 40 && i % 50 < 45) y += 1.5; // Spike
        if (i % 50 > 45 && i % 50 < 50) y -= 0.8; // Dip
        signal.push({ name: i, value: y });
    }
    return signal;
};

const noisySignal = createDummySignal(100, 0.4, 0.5);
const idealSignal = createDummySignal(100, 0, 0).map(point => ({ ...point, value: point.value * 1.2 }));

const data = noisySignal.map((point, index) => ({
    name: point.name,
    noisy: point.value,
    ideal: idealSignal[index].value,
}));


export default function SnrChart() {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer>
                <LineChart data={data}>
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
                        dataKey="noisy"
                        name="Señal Ruidosa"
                        stroke="#DC2626"
                        strokeWidth={2}
                        dot={false}
                    />
                    <Line
                        type="monotone"
                        dataKey="ideal"
                        name="Señal Ideal"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
