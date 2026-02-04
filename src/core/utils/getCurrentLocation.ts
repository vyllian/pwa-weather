type LocationCallback = (pos: GeolocationPosition | null, error?: string) => void;

export function getCurrentLocation(callback: LocationCallback) {
    if (!navigator.geolocation) {
        callback(null, "Geolocation is not available");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => callback(pos),
        (err) => callback(null, err.message),
        { timeout: 10000 }
    );
}