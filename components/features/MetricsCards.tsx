"use client";

import { useStore } from "@/store/useStore";
import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, TrendingUp, DollarSign } from "lucide-react";

function Counter({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) {
    const spring = useSpring(0, { stiffness: 50, damping: 20 });
    const display = useTransform(spring, (current) =>
        prefix + Math.round(current).toLocaleString() + suffix
    );

    useEffect(() => {
        spring.set(value);
    }, [value, spring]);

    return <motion.span>{display}</motion.span>;
}

export default function MetricsCards() {
    const { data, selectedYear, isLoading } = useStore();

    const metrics = useMemo(() => {
        if (!data.length) return { total: 0, topDriver: "N/A", topValue: 0 };

        const yearKey = selectedYear.toString();

        // Aggregation variables
        let total = 0;
        const byType: Record<string, number> = {};

        // Iterate over wide data
        for (let i = 0; i < data.length; i++) {
            const row = data[i];
            const val = row[yearKey] as number; // Access dynamic year key
            if (typeof val === 'number') {
                total += val;
                const type = row["co-benefit_type"];
                if (type) {
                    byType[type] = (byType[type] || 0) + val;
                }
            }
        }

        let topDriver = "N/A";
        let topValue = 0;
        Object.entries(byType).forEach(([type, val]) => {
            if (val > topValue) {
                topValue = val;
                topDriver = type;
            }
        });

        return { total, topDriver, topValue };
    }, [data, selectedYear]);

    if (isLoading) return <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"><div className="animate-pulse h-32 bg-card rounded-xl col-span-3">Loading Data...</div></div>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Card className="bg-card/50 backdrop-blur-md border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Total Benefits ({selectedYear})
                        </CardTitle>
                        <DollarSign className="h-4 w-4 text-teal-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-teal-100">
                            <Counter value={metrics.total} prefix="$" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Estimated economic value
                        </p>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <Card className="bg-card/50 backdrop-blur-md border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Top Co-Benefit Driver
                        </CardTitle>
                        <Leaf className="h-4 w-4 text-green-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-100 truncate" title={metrics.topDriver}>
                            {metrics.topDriver}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 text-green-200/70">
                            Contributes <Counter value={metrics.topValue} prefix="$" />
                        </p>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <Card className="bg-card/50 backdrop-blur-md border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Data Points
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-blue-400" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-100">
                            <Counter value={data.length} />
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Rows analyzed
                        </p>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
