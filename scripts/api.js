const BASE_URL = 'https://pokeapi.co/api/v2/';
const POKEMON_LIMIT = 30;
const CACHE_PREFIX = 'pokedex-cache-';

const apiCache = new Map();

// Liest bereits gespeicherte API-Daten aus dem Cache aus.
function getCachedData(url) {
    if (apiCache.has(url)) {
        return apiCache.get(url);
    }

    try {
        const storedData = localStorage.getItem(CACHE_PREFIX + url);
        if (storedData === null) return null;
        const data = JSON.parse(storedData);
        apiCache.set(url, data);
        return data;
    } catch (error) {
        return null;
    }
}

// Speichert API-Daten in der Map und im localStorage.
function saveCachedData(url, data) {
    apiCache.set(url, data);

    try {
        localStorage.setItem(
            CACHE_PREFIX + url,
            JSON.stringify(data)
        );
    } catch (error) {
        console.warn('Could not save persistent cache:', error);
    }
}

