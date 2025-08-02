export const getCurrentLocation = (): Promise<{ lat: number; lon: number }> => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject("Geolocation not supported");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const cords = { lat: latitude, lon: longitude };
                resolve(cords);
            },
            () => {
                reject("Permission denied or location unavailable");
            }
        );
    });
};
