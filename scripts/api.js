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

    return {
        pokemons: await fetchPokemonDetails(pokemonList.results),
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

// Ruft sämtliche Pokémon-Namen und URLs ab, jedoch keine Detaildaten.
// count: Gesamtanzahl der verfügbaren Pokémon innerhalb der API.
// Die Namensliste wird erst bei der ersten Suche geladen und gecacht.
async function fetchAllPokemonNames() {
    const pokemonList = await fetchPokemonList(0);
    const url = `${BASE_URL}pokemon/?limit=${pokemonList.count}&offset=0`;
    const allPokemonList = await fetchData(url);

    return allPokemonList.results;
}

// Ruft die Entwicklungskette des ausgewählten Pokémon ab.
async function fetchPokemonEvolution(pokemon) {
    const species = await fetchData(pokemon.species.url);

    if (!species.evolution_chain) return null;

    const evolution = await fetchData(species.evolution_chain.url);
    return await fetchEvolutionNode(evolution.chain);
}

// Lädt die einzelnen Pokémon eines Entwicklungsbaums rekursiv.
async function fetchEvolutionNode(chain) {
    const species = await fetchData(chain.species.url);
    const variety = species.varieties.find(entry => entry.is_default);
    const pokemon = variety ? await fetchData(variety.pokemon.url) : null;

    return {
        name: chain.species.name,
        pokemon: pokemon,
        evolutions: await Promise.all(
            chain.evolves_to.map(fetchEvolutionNode)
        )
    };
}