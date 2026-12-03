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

// Ruft Daten aus dem Cache oder von der API ab.
async function fetchData(url) {
    const cachedData = getCachedData(url);
    if (cachedData !== null) {
        return cachedData;
    }

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    saveCachedData(url, data);
    return data;
}

// Ruft eine Liste mit Pokémon-Namen und URLs ab.
// limit: Bestimmt, wie viele Pokémon pro Anfrage geladen werden.
// offset: Bestimmt, wie viele bereits geladene Pokémon übersprungen werden.
// Dadurch beginnt die nächste API-Abfrage an der entsprechenden Position.
async function fetchPokemonList(offset) {
    const url = `${BASE_URL}pokemon/?limit=${POKEMON_LIMIT}&offset=${offset}`;
    return await fetchData(url);
}
async function fetchPokemonList(offset) {
    const url = `${BASE_URL}pokemon/?limit=${POKEMON_LIMIT}&offset=${offset}`;
    return await fetchData(url);
}

// Ruft die Detaildaten aller Pokémon einer Seite parallel ab.
// next: Enthält die URL zur nächsten Seite oder null,
// wenn keine weiteren Pokémon vorhanden sind.
// hasMore: Speichert als Boolean, ob weitere Pokémon geladen werden können.
// Dieser Wert wird später zur Steuerung des Load-More-Buttons verwendet.
async function fetchPokemonBatch(offset) {
    const pokemonList = await fetchPokemonList(offset);
    const promises = [];

    for (const pokemon of pokemonList.results) {
        promises.push(fetchData(pokemon.url));
    }

    return {
        pokemons: await Promise.all(promises),
        hasMore: pokemonList.next !== null
    };
}

