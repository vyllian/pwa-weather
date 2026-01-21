export type Photo = {
    id: string;
    width: number;
    height: number;
    urls: { full: string; raw: string; regular: string; small: string; thumb: string; };
    color: string | null;
    user: {
        username: string;
        name: string;
    };
    query: string;
};