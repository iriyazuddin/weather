/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import * as React from "react";
import { Cloud } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";

const chartConfig = {
    co: {
        label: "CO",
        color: "var(--chart-1)",
    },
    no2: {
        label: "NO2",
        color: "var(--chart-2)",
    },
    o3: {
        label: "O3",
        color: "var(--chart-3)",
    },
    pm25: {
        label: "PM2.5",
        color: "var(--chart-4)",
    },
    pm10: {
        label: "PN10",
        color: "var(--chart-5)",
    },
    so2: {
        label: "SO2",
        color: "var(--chart-6)",
    },
} satisfies ChartConfig;

export function AirPollutionPie({ air }: any) {

    const airInfo: any = air.list[0];

    const chartData = [
        { name: "co", data: airInfo.components.co, fill: "var(--color-co)" },
        { name: "no2", data: airInfo.components.no2, fill: "var(--color-no2)" },
        { name: "o3", data: airInfo.components.o3, fill: "var(--color-o3)" },
        { name: "pm25", data: airInfo.components.pm2_5, fill: "var(--color-pm25)" },
        { name: "pm10", data: airInfo.components.pm10, fill: "var(--color-pm10)" },
        { name: "so2", data: airInfo.components.so2, fill: "var(--color-so2)" },
    ];

    return (
        <Card className="flex flex-col gap-10 !p-[2rem] shadow-none bg-transparent border w-full border-[var(--custom-border)]">
            <CardHeader className="items-center pb-0">
                <CardTitle className="flex gap-2 justify-center items-center">
                    <Cloud></Cloud>
                    <h2 className="text-xl font-bold tracking-tight text-base-content">
                        Air Pollution
                    </h2>
                </CardTitle>
                <CardDescription className="text-center text-base-content/70">Air Quality Index (AQI): Moderate</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center items-center pb-0">
                <ChartContainer
                    config={chartConfig}
                    className="aspect-square max-w-[300px] w-full"
                >
                    <PieChart>
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Pie
                            data={chartData}
                            dataKey="data"
                            nameKey="name"
                            innerRadius={60}
                            strokeWidth={5}
                        >
                            <Label
                                content={({ viewBox }) => {
                                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                                        return (
                                            <text
                                                x={viewBox.cx}
                                                y={viewBox.cy}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                            >
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={viewBox.cy}
                                                    className="fill-base-content text-3xl font-bold"
                                                >
                                                    {airInfo.main.aqi}
                                                </tspan>
                                                <tspan
                                                    x={viewBox.cx}
                                                    y={(viewBox.cy || 0) + 24}
                                                    className="fill-base-content/70 text-base-content"
                                                >
                                                    AQI
                                                </tspan>
                                            </text>
                                        )
                                    }
                                }}
                            />
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
            <CardFooter className="flex-col gap-2 text-sm">
                <div className="grid grid-cols-2 gap-4 w-full max-w-md mx-auto">
                    <div className="flex items-center gap-2 justify-start">
                        <div className="h-2 w-2 rounded-full flex-shrink-0 bg-[var(--chart-1)]"></div>
                        <span className="text-muted-foreground text-xs">CO: {airInfo.components.co} μg/m³</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                        <div className="h-2 w-2 rounded-full flex-shrink-0 bg-[var(--chart-2)]"></div>
                        <span className="text-muted-foreground text-xs">NO2: {airInfo.components.no2} μg/m³</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                        <div className="h-2 w-2 rounded-full flex-shrink-0 bg-[var(--chart-3)]"></div>
                        <span className="text-muted-foreground text-xs">O3: {airInfo.components.o3} μg/m³</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                        <div className="h-2 w-2 rounded-full flex-shrink-0 bg-[var(--chart-4)]"></div>
                        <span className="text-muted-foreground text-xs">PM2.5: {airInfo.components.pm2_5} μg/m³</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                        <div className="h-2 w-2 rounded-full flex-shrink-0 bg-[var(--chart-5)]"></div>
                        <span className="text-muted-foreground text-xs">PM10: {airInfo.components.pm10} μg/m³</span>
                    </div>
                    <div className="flex items-center gap-2 justify-start">
                        <div className="h-2 w-2 rounded-full flex-shrink-0 bg-[var(--chart-6)]"></div>
                        <span className="text-muted-foreground text-xs">SO2: {airInfo.components.so2} μg/m³</span>
                    </div>
                </div>
            </CardFooter>
        </Card>
    )
}
