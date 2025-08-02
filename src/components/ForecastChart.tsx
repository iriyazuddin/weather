/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import * as React from "react"
import { BarChart, Bar, CartesianGrid, XAxis, YAxis } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import {
    ChartConfig,
    ChartContainer,
    ChartLegend,
    ChartLegendContent,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

import { Thermometer } from "lucide-react"


const chartConfig = {
    visitors: {
        label: "Visitors",
    },
    temperature: {
        label: "Temperature",
        color: "var(--chart-1)",
    },
    humidity: {
        label: "Humidity",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

const formatTime = (datetime: string): string => {
    const date = new Date(datetime);

    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
}


export default function ForecastChart({ forecast }: any) {

    const chartData = [];

    for (const weather of forecast) {
        chartData.push({ date: weather.dt_txt, temperature: Math.round(weather.main.temp), humidity: weather.main.humidity })
    }

    return (
        <Card className="flex flex-col gap-10 !p-[2rem] shadow-none bg-transparent border w-full border-[var(--custom-border)]">
            <CardHeader className="items-center pb-0">
                <CardTitle className="flex gap-2 justify-center items-center">
                    <Thermometer className="h-5 w-5 mt-1" />
                    <h2 className="text-xl font-bold tracking-tight text-base-content">
                        Temperature and Humidity Forecast
                    </h2>
                </CardTitle>
                <CardDescription className="text-center text-base-content/70">
                    Weather conditions for the next few hours
                </CardDescription>
            </CardHeader>
            <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
                <ChartContainer config={chartConfig}>
                    <BarChart accessibilityLayer data={chartData}>
                        <CartesianGrid vertical={false} />

                        <YAxis
                            yAxisId="left"
                            orientation="left"
                            domain={[0, 40]}
                            ticks={[0, 10, 20, 30, 40]}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            domain={[0, 100]}
                            ticks={[0, 25, 50, 75, 100]}
                            axisLine={false}
                            tickLine={false}
                        />

                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                            tickFormatter={(value) => {
                                return formatTime(value)
                            }}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={
                                <ChartTooltipContent
                                    labelFormatter={(value) => {
                                        return new Date(value).toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            year: 'numeric'
                                        })
                                    }}
                                    indicator="dot"
                                />
                            }
                        />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar dataKey="temperature" yAxisId="left" type="natural" fill="var(--color-temperature)" radius={4} />
                        <Bar dataKey="humidity" yAxisId="right" type="natural" fill="var(--color-humidity)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
