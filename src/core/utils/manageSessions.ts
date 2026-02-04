import type {Location} from "@/core/types/Location.ts";

const HISTORY_KEY = "search-history";

export function addToSession(key: string, value: string){
    sessionStorage.setItem(key, value);
}

export function getFromSession<T>(key: string): T | null{
    try {
        const value = sessionStorage.getItem(key);
        if (!value || value==="undefined") return null;

        if (key === "last-updated-at") {
            return new Date(value) as T;
        }

        return JSON.parse(value) as T;
    }catch (error){
        console.error(`Error parsing session key "${key}":`, error);
        return null;
    }
}

export function removeFromSession(key: string){
    sessionStorage.removeItem(key);
}

export function addCityToHistory(value: Location) {
    const LIMIT = 5;
    const history = getAllCityHistory();

    const updated = [
        ...history.filter(loc => loc.lat !== value.lat || loc.lon !== value.lon),
        value
    ].slice(-LIMIT);

    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}

export function getAllCityHistory():Location[]{
    const rawData = sessionStorage.getItem(HISTORY_KEY);
    return rawData ? JSON.parse(rawData) : []
}