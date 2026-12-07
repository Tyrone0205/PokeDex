const BASE_URL = 'https://pokeapi.co/api/v2/';
const POKEMON_LIMIT = 20;

const apiCache = new Map();

// Ruft Daten aus dem Cache oder von der API ab.
// Bereits geladene API-Daten werden während der Laufzeit wiederverwendet.
async function fetchData(url) {
    if (apiCache.has(url)) {
        return apiCache.get(url);
    }

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    apiCache.set(url, data);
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

// Ruft die Detaildaten der übergebenen Pokémon parallel ab.
function fetchPokemonDetails(pokemonEntries) {
    const promises = [];

    for (const pokemon of pokemonEntries) {
        promises.push(fetchData(pokemon.url));
    }

    return Promise.all(promises);
}