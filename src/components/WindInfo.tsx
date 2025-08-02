/* eslint-disable @typescript-eslint/no-explicit-any */
import Card from "./Card";
import { Compass, Gauge, Mountain, Waves, Wind } from "lucide-react";

export default function WindInfo({ weather }: any) {

    const getWindDirection = (deg: number) => {
        const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        return directions[Math.round(deg / 45) % 8];
    };

    return (
        <Card className="gap-10 p-[2rem]">
            <div className="flex items-center justify-center gap-2">
                <Wind className="h-5 w-5 mt-1" />
                <h2 className="text-xl font-bold tracking-tight">
                    Wind & Pressure
                </h2>
            </div>

            <div className="w-full flex justify-between gap-5 flex-wrap">

                <div className="flex justify-start items-start flex-col">
                    <h3 className="text-sm font-semibold mb-4">Wind</h3>
                    <div className="space-y-5 w-full">

                        <div className="flex items-start gap-2">
                            <Wind className="h-5 w-5 text-blue-400 dark:text-blue-300" />
                            <span className="text-sm text-base-content/70 text-muted-foreground">{Math.round(weather.wind.speed)} km/h</span>
                        </div>

                        <div className="flex items-start gap-2">
                            <Compass className="h-5 w-5" />
                            <span className="text-sm  text-base-content/70 text-muted-foreground">
                                {getWindDirection(weather.wind.deg)} ({weather.wind.deg}°)</span>
                        </div>

                        <div className="flex items-start gap-2">
                            <Wind className="h-5 w-5 text-blue-400 dark:text-blue-300" />
                            <span className="text-sm text-base-content/70 text-muted-foreground">
                                Gust: {Math.round(weather.wind.gust)} km/h
                            </span>
                        </div>

                    </div>
                </div>

                <div className="flex justify-start items-start flex-col">
                    <h3 className="text-sm font-semibold mb-4">Pressure</h3>
                    <div className="space-y-5 w-full">

                        <div className="flex items-start gap-2">
                            <Gauge className="h-5 w-5 text-red-400 dark:text-red-300" />
                            <span className="text-sm text-base-content/70 text-muted-foreground">{weather.main.pressure} mb</span>
                        </div>

                        <div className="flex items-start gap-2">
                            <Waves className="h-5 w-5 text-blue-400 dark:text-blue-300" />
                            <span className="text-sm text-base-content/70 text-muted-foreground">
                                Sea Level: {weather.main.sea_level} hPa
                            </span>
                        </div>

                        <div className="flex items-start gap-2">
                            <Mountain className="h-5 w-5 text-green-400 dark:text-green-300" />
                            <span className="text-sm text-base-content/70 text-muted-foreground">
                                Ground Level: {weather.main.grnd_level} hPa
                            </span>
                        </div>

                    </div>
                </div>

            </div>
        </Card>
    );
}