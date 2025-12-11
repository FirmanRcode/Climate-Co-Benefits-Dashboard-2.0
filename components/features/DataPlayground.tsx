"use client";

import { useState, useMemo } from 'react';
import { useStore } from '@/store/useStore';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DataPlayground() {
    const { data, selectedYear } = useStore();
    const [chartType, setChartType] = useState<'bar' | 'area'>('bar');

    const chartData = useMemo(() => {
        if (!data.length) return [];
        const yearKey = selectedYear.toString();

        // Aggregation
        const agg: Record<string, number> = {};
        for (const row of data) {
            const val = row[yearKey] as number;
            if (typeof val === 'number') {
                const type = row["co-benefit_type"];
                agg[type] = (agg[type] || 0) + val;
            }
        }

        return Object.entries(agg)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 10);
    }, [data, selectedYear]);

    return (
        <Card className="col-span-1 md:col-span-3 bg-card/50 backdrop-blur-md border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Data Playground: Benefit Distribution ({selectedYear})</CardTitle>
                <div className="space-x-2">
                    <Button variant={chartType === 'bar' ? 'default' : 'outline'} size="sm" onClick={() => setChartType('bar')}>Bar Race</Button>
                    <Button variant={chartType === 'area' ? 'default' : 'outline'} size="sm" onClick={() => setChartType('area')}>Graph</Button>
                </div>
            </CardHeader>
            <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                    {chartType === 'bar' ? (
                        <BarChart data={chartData} layout="vertical" margin={{ left: 50 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis type="number" stroke="#888" tickFormatter={(v) => `$${v / 1000}k`} />
                            <YAxis dataKey="name" type="category" width={150} stroke="#888" tick={{ fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#000', borderColor: '#333' }}
                                itemStyle={{ color: '#fff' }}
                                formatter={(v: number) => [`$${v.toFixed(2)}`, 'Benefit']}
                            />
                            <Bar dataKey="value" fill="#2dd4bf" radius={[0, 4, 4, 0]} animationDuration={500} />
                        </BarChart>
                    ) : (
                        <AreaChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis dataKey="name" stroke="#888" />
                            <YAxis stroke="#888" tickFormatter={(v) => `$${v / 1000}k`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#000', borderColor: '#333' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} animationDuration={500} />
                        </AreaChart>
                    )}
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
