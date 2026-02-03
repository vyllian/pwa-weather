export function getCurrentLocation(callback: (pos: GeolocationPosition) =>void){
    navigator.geolocation.getCurrentPosition(callback, (err) => {
        throw new Error(err.message);
    });
}