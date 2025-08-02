"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import Header from "@/components/Header";
import Weather from "@/components/Weather";
import { useEffect, useState } from "react";
import Forecast from "@/components/Forecast";
import WindInfo from "@/components/WindInfo";
import { AirPollutionPie } from "@/components/AirPollutionPie";

import Lottie from "lottie-react";
import { useAppStore } from "@/store/useAppStore";
import animationData from '../../public/Weather-partly-shower.json';
import { Dialog, DialogContent, DialogTitle, DialogHeader, DialogFooter } from "@/components/ui/dialog";
import { getCurrentLocation } from "@/utils/getCurrentLocation";
import { AlertCircle, MapPin, Navigation } from "lucide-react";

export default function Home() {

  const [air, setAir] = useState<any>(null);
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any>(null);

  const isApiUpdate = useAppStore((s) => s.isApiUpdate);
  const setIsApiUpdate = useAppStore((s) => s.setIsApiUpdate);

  const setIsAppLoaded = useAppStore((s) => s.setIsAppLoaded);

  const [showDialog, setShowDialog] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {

    let cords: any = null;
    const saved = localStorage.getItem("weather_location");

    if (saved !== null) {
      cords = JSON.parse(saved)
    } else {
      setShowDialog(true);
    }

    setIsAppLoaded(false);
    setAir(false);
    setWeather(false);
    setForecast(false);

    if (cords === null && !isApiUpdate) return;

    const lat = cords.lat;
    const lon = cords.lon;

    const fetchData = async () => {
      try {
        const [weatherRes, forecastRes, airRes] = await Promise.all([
          fetch(`/api/weather/current?lat=${lat}&lon=${lon}`),
          fetch(`/api/weather/forecast?lat=${lat}&lon=${lon}`),
          fetch(`/api/weather/air?lat=${lat}&lon=${lon}`),
        ]);

        const weatherData = await weatherRes.json();
        const forecastData = await forecastRes.json();
        const airData = await airRes.json();

        if (isApiUpdate) {
          setWeather(weatherData);
          setForecast(forecastData);
          setAir(airData);
          setIsApiUpdate(false);
          setIsAppLoaded(true);
        } else {
          setTimeout(() => {
            setWeather(weatherData);
            setForecast(forecastData);
            setAir(airData);
            setIsAppLoaded(true);
          }, 5000);
        }

      } catch (err) {
        console.error("Error fetching weather data", err);
      }
    };

    fetchData();

    setHasMounted(false);

  }, [hasMounted, isApiUpdate]);

  const handleGetLocation = async () => {

    try {
      const currentCords = await getCurrentLocation();
      localStorage.setItem("weather_location", JSON.stringify(currentCords));
      setShowDialog(false);
      setHasMounted(true);
    } catch {
      const currentCords = { lat: 25.276987, lon: 55.296249 };
      localStorage.setItem("weather_location", JSON.stringify(currentCords));
      setShowDialog(false);
      setHasMounted(true);
    }

  };

  const rejectGetLocation = () => {
    const currentCords = { lat: 25.276987, lon: 55.296249 };
    localStorage.setItem("weather_location", JSON.stringify(currentCords));
    setShowDialog(false);
    setHasMounted(true);
  };

  if (!weather || !forecast || !air) {

    return (
      <>
        <Header></Header>

        <div className="flex justify-center items-center" style={{ height: 'calc(100vh - 4.5rem)' }}>
          <Lottie className="w-45 h-45" animationData={animationData} loop={true} />
        </div>

        <Dialog open={showDialog} onOpenChange={rejectGetLocation}>
          <DialogContent className="sm:max-w-md bg-[var(--bg-color)] border-none">
            <DialogHeader>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <DialogTitle className="text-center text-xl">Location Access</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="flex flex-col gap-3 items-start space-x-3">
                <p className="text-sm text-gray-600">
                  Enable location access for accurate weather updates based on your current
                  location.
                </p>
                <p className="text-sm text-blue-700">
                  After clicking &apos;Allow&apos;, your browser will ask for permission to
                  access your location. Please confirm in the browser prompt to enable
                  location-based weather updates.
                </p>
              </div>
              <div className="flex items-start space-x-3 bg-amber-50 p-3 rounded-lg">
                <AlertCircle className="h-5 w-5 text-amber-500 mt-1 shrink-0" />
                <p className="text-sm text-amber-800">
                  If you prefer not to share your location, we&apos;ll show weather for our
                  default location (Dubai, UAE).
                </p>
              </div>
            </div>
            <DialogFooter className="!justify-between mt-6">
              <button
                className="btn w-full sm:w-auto rounded-md focus-visible:outline-none"
                onClick={rejectGetLocation}
              >
                Maybe later
              </button>
              <button
                className="btn w-full sm:w-auto rounded-md focus-visible:outline-none text-gray-50 bg-blue-600 hover:bg-blue-700"
                onClick={handleGetLocation}
              >
                Allow location access
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </>
    );

  }

  return (
    <>
      <Header></Header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-[1.5rem] px-[2rem]">
        <Weather weather={weather} forecast={forecast}></Weather>

        <div className="flex flex-col flex-wrap gap-5">
          <WindInfo weather={weather}></WindInfo>
          <Forecast forecast={forecast} forecastType='WindForecast'></Forecast>
        </div>

        <AirPollutionPie air={air}></AirPollutionPie>
      </div>

      <Forecast forecast={forecast}></Forecast>

    </>
  );
}
