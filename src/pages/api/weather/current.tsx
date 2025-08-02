/* eslint-disable @typescript-eslint/no-explicit-any */
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { lat, lon } = req.query;
    const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;

    if (!lat || !lon) {
        return res.status(400).json({ error: 'lat and lon are required' });
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );
        const data = await response.json();
        res.status(200).json(data);
    } catch (error: any) {
        res.status(500).json({ error: error.message || 'Internal server error' });
    }
}
    