"use client";

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = Array.from({ length: 50 }, (_, i) => {
    const freq = Math.pow(10, i / 10);
    return {
        freq,
        "ruido1f": 1 / freq,
        "ruidoBlanco": 0.1,
    };
});

export default function PsdChart() {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                        dataKey="freq" 
                        type="number" 
                        scale="log" 
                        domain={['auto', 'auto']}
                        name="Frecuencia"
                    />
                    <YAxis 
                        type="number" 
                        scale="log" 
                        domain={['auto', 'auto']}
                        name="Potencia"
                    />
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
                        dataKey="ruido1f"
                        name="Ruido 1/f (Rosa)"
                        stroke="#ea580c"
                        strokeWidth={3}
                        dot={false}
                    />
                    <Line
                        type="monotone"
                        dataKey="ruidoBlanco"
                        name="Ruido Blanco"
                        stroke="#64748b"
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        dot={false}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
