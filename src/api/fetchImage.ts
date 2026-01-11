import {createApi} from "unsplash-js";
import type {Photo} from "@/types/Photo.ts";

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const api = createApi({
    accessKey: ACCESS_KEY,
});

async function fetchImage(query: string): Promise<Photo> {
    const result = await api.search.getPhotos({ query: query, orientation: "landscape" });

    if (result.type === "error") {
        throw new Error(`HTTP ${result.status}: ${result.errors}`);
    }

    if (!result.response.results.length) {
        throw new Error("No images found");
    }
    return result.response.results[0];
}

export default fetchImage;