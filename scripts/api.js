const BASE_URL = 'https://pokeapi.co/api/v2/';
const POKEMON_LIMIT = 20;

const apiCache = new Map();
const pendingRequests = new Map();

// Ruft Daten aus dem Cache oder von der API ab.
async function fetchData(url) {
    if (apiCache.has(url)) {
        return apiCache.get(url);
    }
    if (pendingRequests.has(url)) {
        return pendingRequests.get(url);
    }
    const request = requestData(url).finally(() => pendingRequests.delete(url));
    pendingRequests.set(url, request);
    return request;
}

// Ruft API-Daten ab und speichert sie im Cache.
async function requestData(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    apiCache.set(url, data);
    return data;
}

// Ruft eine Seite der Pokémon-Liste ab.
async function fetchPokemonList(offset) {
    const url = `${BASE_URL}pokemon/?limit=${POKEMON_LIMIT}&offset=${offset}`;
    return await fetchData(url);
}

// Lädt die Detaildaten eines Pokémon-Blocks.
async function fetchPokemonBatch(offset) {
    const pokemonList = await fetchPokemonList(offset);

    return {
        pokemons: await fetchPokemonDetails(pokemonList.results),
        hasMore: pokemonList.next !== null
    };
}

// Ruft die Detaildaten mehrerer Pokémon parallel ab.
function fetchPokemonDetails(pokemonEntries) {
    const promises = [];

    for (const pokemon of pokemonEntries) {
        promises.push(fetchData(pokemon.url));
    }

    return Promise.all(promises);
}

// Ruft sämtliche Pokémon-Namen und URLs ab.
async function fetchAllPokemonNames() {
    const pokemonList = await fetchPokemonList(0);
    const url = `${BASE_URL}pokemon/?limit=${pokemonList.count}&offset=0`;
    const allPokemonList = await fetchData(url);

    return allPokemonList.results;
}

// Ruft die Entwicklungskette eines Pokémon ab.
async function fetchPokemonEvolution(pokemon) {
    const species = await fetchData(pokemon.species.url);

    if (!species.evolution_chain) return null;

    const evolution = await fetchData(species.evolution_chain.url);
    return await fetchEvolutionNode(evolution.chain);
}

// Lädt die Pokémon eines Entwicklungsbaums rekursiv.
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