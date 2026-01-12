import {createApi} from "unsplash-js";
import type {Photo} from "@/utils/types/Photo.ts";
import {UNSPLASH_API_KEY} from "@/utils/storage/constants.ts";

const api = createApi({
    accessKey: UNSPLASH_API_KEY,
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