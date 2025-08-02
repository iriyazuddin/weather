/* eslint-disable @typescript-eslint/no-explicit-any */
import Card from "@/components/Card";
import { CloudRain, Droplets, Gauge, Wind } from "lucide-react";
import { ClearSky, Cloudy, Rainy, Sunny } from "../../public/weather-icon";

export default function Weather({ weather, forecast }: any) {

    const getWeatherIcon = (main: string) => {
        switch (main.toLowerCase()) {
            case 'clear':
                return (
                    <Sunny className="w-32 h-32 text-yellow-500 transition-transform hover:scale-105" />
                );
            case 'clouds':
                return (
                    <Cloudy className="w-32 h-32 text-gray-500 transition-transform hover:scale-105" />
                );
            case 'rain':
                return (
                    <Rainy className="w-32 h-32 text-blue-500 transition-transform hover:scale-105" />
                );
            default:
                return (
                    <ClearSky className="w-32 h-32 text-yellow-400 transition-transform hover:scale-105" />
                );
        }
    };

    return (
        <Card>
            <div className="px-6 py-6">
                <div className="flex justify-between items-start gap-5 flex-wrap">
                    <div className="space-y-1">
                        <h2 className="text-xl font-bold tracking-tight">
                            {weather.name}, {weather.sys.country}
                        </h2>
                        <div className="space-y-1">
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                                Today,{' '}
                                {new Date().toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    month: 'short',
                                    day: 'numeric',
                                })}
                            </p>
                            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                                {new Date().toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </p>
                        </div>
                    </div>
                    <div className="transform transition-transform hover:scale-105 duration-300">
                        {getWeatherIcon(weather.weather[0].main)}
                    </div>
                </div>

                {/* Temperature Section */}
                <div className="mt-2 mb-8">
                    <div className="flex items-end mb-2">
                        <p className="text-8xl font-bold tracking-tighter">
                            {Math.round(weather.main.temp)}°
                        </p>
                        <p className="text-2xl font-bold mb-2 ml-1">
                            C
                        </p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xl font-semibold text-muted-foreground">
                            {weather.weather[0].main}
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                            Feels like {Math.round(weather.main.feels_like)}°
                            C
                        </p>
                    </div>
                </div>

                {/* Weather Details Grid */}
                <div className="grid gap-6 w-full text-sm text-muted-foreground">
                    <div className="flex items-center flex-wrap">
                        <CloudRain className="w-5 h-5 mr-2 flex-shrink-0 text-blue-400" />
                        <span className="text-xs sm:text-sm">
                            Rain Chance: {Math.round(forecast.list[0].pop * 100)}%
                        </span>
                    </div>
                    <div className="flex items-center flex-wrap">
                        <Wind className="w-5 h-5 mr-2 flex-shrink-0 text-blue-400" />
                        <span className="text-xs sm:text-sm">
                            Wind Speed: {Math.round(weather.wind.speed)}
                            km/h
                        </span>
                    </div>
                    <div className="flex items-center flex-wrap">
                        <Droplets className="w-5 h-5 mr-2 flex-shrink-0 text-blue-400" />
                        <span className="text-xs sm:text-sm">
                            Humidity: {weather.main.humidity}%
                        </span>
                    </div>
                    <div className="flex items-center flex-wrap">
                        <Gauge className="w-5 h-5 mr-2 flex-shrink-0 text-red-400" />
                        <span className="text-xs sm:text-sm">
                            Pressure: {weather.main.pressure} mb
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    );
}