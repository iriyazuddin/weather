/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import Card from "./Card";
import ForecastChart from './ForecastChart';
import { Cloud, MoveUp, Wind } from "lucide-react";
import { ClearSky, Cloudy, Rainy, Sunny } from "../../public/weather-icon";
import { useState } from "react";


const getCurrentDateString = (): string => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const formatTime = (datetime: string): string => {
    const date = new Date(datetime);

    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    });
}

const formatDate = (datetime: string): string => {

    const d = new Date(datetime);

    const day = d.getDate();
    const month = d.toLocaleString("en-US", { month: "short" });

    return `${day} ${month}`;

}

function getClosestToCurrentTimePerDay(data: any[]) {

    const now = new Date();

    const groupedByDate: Record<string, any[]> = {};

    data.forEach(item => {
        const dateOnly = item.dt_txt.split(" ")[0];
        if (!groupedByDate[dateOnly]) {
            groupedByDate[dateOnly] = [];
        }
        groupedByDate[dateOnly].push(item);
    });

    const result = Object.values(groupedByDate).map(entries => {
        return entries.reduce((closest, current) => {
            const currentDiff = Math.abs(new Date(current.dt_txt).getTime() - now.getTime());
            const closestDiff = Math.abs(new Date(closest.dt_txt).getTime() - now.getTime());
            return currentDiff < closestDiff ? current : closest;
        });
    });

    return result;

}


export default function Forecast({ forecast, forecastType }: any) {

    return (
        <>
            {forecastType === 'WindForecast' ? <WindForecast forecast={forecast} ></WindForecast> : <TempAndHumidForecast forecast={forecast}></TempAndHumidForecast>}
        </>
    );

}

function WindForecast({ forecast }: any) {

    return (
        <Card className="grow gap-10 p-[2rem]">
            <div className="flex items-center justify-center gap-2">
                <Wind className="h-5 w-5 mt-1" />
                <h2 className="text-xl font-bold tracking-tight">
                    Hourly Wind Forecast
                </h2>
            </div>

            <div className="w-full flex justify-center gap-4">
                {forecast.list
                    .filter((event: any) => event.dt_txt.startsWith(getCurrentDateString()))
                    .reverse()
                    .slice(0, 5)
                    .reverse()
                    .map((weather: any, index: number) => (
                        <div key={index} className="flex flex-col items-center justify-center gap-4 w-[7rem]">
                            <p className="text-sm text-base-content/70 font-medium text-muted-foreground">{formatTime(weather.dt_txt)}</p>
                            <MoveUp className="text-blue-400 dark:text-blue-300" style={{ transform: `rotate(${weather.wind.deg || 0}deg)` }} />
                            <p className="text-sm font-semibold">{Math.round(weather.wind.speed)} km/h</p>
                        </div>
                    ))}
            </div>
        </Card>
    );

}

function TempAndHumidForecast({ forecast }: any) {

    const [activeDate, setActiveDate] = useState<string>(getCurrentDateString());
    const [forecastData, setForecastData] = useState<any>(forecast.list.filter((event: any) => event.dt_txt.startsWith(getCurrentDateString())));

    const getWeatherIcon = (main: string) => {

        switch (main.toLowerCase()) {
            case 'clear':
                return (
                    <Sunny className="w-6 h-6 text-yellow-500" />
                );
            case 'clouds':
                return (
                    <Cloudy className="w-6 h-6 text-gray-500" />
                );
            case 'rain':
                return (
                    <Rainy className="w-6 h-6 text-blue-500" />
                );
            default:
                return (
                    <ClearSky className="w-6 h-6 text-yellow-400" />
                );
        }
    };

    const handleClick = (date: string) => {
        date = date.split(' ')[0];
        setActiveDate(date);
        setForecastData(forecast.list.filter((event: any) => event.dt_txt.startsWith(date)));
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pb-[1.5rem] px-[2rem]">

            <ForecastChart forecast={forecastData.slice(0, 5)}></ForecastChart>

            <Card className="gap-10 py-[2rem] px-[1.5rem]">
                <div className="flex items-center justify-center gap-2">
                    <Cloud className="h-5 w-5 mt-1" />
                    <h2 className="text-xl font-bold tracking-tight">
                        Daily Forecast
                    </h2>
                </div>

                <div className="w-full flex flex-wrap gap-5">
                    {
                        getClosestToCurrentTimePerDay(forecast.list)
                            .slice(0, 15)
                            .map((weather: any, index: number) => (
                                <div key={index} onClick={() => handleClick(weather.dt_txt)} className="p-5 border-1 border-[var(--custom-border)] rounded-lg hover:bg-base-200 cursor-pointer flex flex-col items-center justify-center gap-3 w-[7rem]"
                                    style={{ backgroundColor: weather.dt_txt.startsWith(activeDate) && 'var(--color-base-300)' }}>
                                    <p className="text-sm text-base-content/70 font-medium text-muted-foreground">{formatDate(weather.dt_txt)}</p>
                                    <div className="flex justify-center">
                                        {getWeatherIcon(weather.weather[0].main)}
                                    </div>
                                    <p className="text-sm font-semibold">{Math.round(weather.main.temp)}°C</p>
                                </div>
                            ))
                    }
                </div>
            </Card>

        </div >
    )
}