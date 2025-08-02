/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import clsx from "clsx";
import { useAppStore } from "@/store/useAppStore";
import { useState, useRef, useEffect } from "react";

export default function SearchInput() {

    const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

    const [query, setQuery] = useState("");
    const [filtered, setFiltered] = useState<any[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceRef = useRef<NodeJS.Timeout | null>(null);

    const setIsApiUpdate = useAppStore((s) => s.setIsApiUpdate);

    const isAppLoaded = useAppStore((s) => s.isAppLoaded);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);

        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        setLoading(true);
        setShowDropdown(true);

        if (value.trim()) {
            debounceRef.current = setTimeout(async () => {
                try {
                    const response = await fetch(
                        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
                            value
                        )}&limit=5&appid=${apiKey}`
                    );
                    const data = await response.json();
                    setFiltered(data);
                } catch {
                    setFiltered([]);
                } finally {
                    setTimeout(() => {
                        setLoading(false);
                    }, 500);
                }
            }, 1000);
        } else {
            setFiltered([]);
            setShowDropdown(false);
        }
    };

    const handleSelect = (item: any) => {
        const cityName = `${item.name}${item.state ? ", " + item.state : ""}, ${item.country}`;
        setQuery(cityName);
        setShowDropdown(false);
        localStorage.setItem("weather_location", JSON.stringify({ lat: item.lat, lon: item.lon }));
        setIsApiUpdate(true);
    };

    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    return (
        <div className="relative w-full max-w-md">
            <label
                className={clsx('input !rounded-lg !outline-none flex items-center gap-2 w-full', {
                    '!rounded-bl-none !rounded-br-none': showDropdown,
                })}>
                <svg
                    className="h-[1.5em] opacity-50"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                >
                    <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                    </g>
                </svg>
                <input
                    type="search"
                    placeholder="Search for a city..."
                    className="grow outline-none"
                    value={query}
                    onChange={handleChange}
                    ref={inputRef}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                    onFocus={() => {
                        if (filtered.length > 0) setShowDropdown(true);
                    }}
                    disabled={isAppLoaded ? false : true}
                />
            </label>

            {showDropdown && (
                <ul className="absolute left-0 right-0 z-10 menu bg-base-100 rounded-lg shadow mt-0 rounded-tl-none rounded-tr-none w-full border border-t-0 border-[color-mix(in oklab, var(--color-base-content) 20%, rgba(0, 0, 0, 0))]">
                    {loading ? (
                        <li className="p-2">Waiting...</li>
                    ) : filtered.length > 0 ? (
                        filtered.map((item, i) => {
                            const cityName = `${item.name}${item.state ? ", " + item.state : ""}, ${item.country}`;
                            return (
                                <li key={i}>
                                    <a
                                        className="p-2 hover:bg-base-200 cursor-pointer"
                                        onClick={() => handleSelect(item)}
                                    >
                                        {cityName}
                                    </a>
                                </li>
                            );
                        })
                    ) : (
                        <li className="p-2">City not found</li>
                    )}
                </ul>
            )}
        </div>
    );
}
