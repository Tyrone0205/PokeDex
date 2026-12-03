const pokemons = [];

let offset = 0;
let hasMore = true;

const loadingScreenRef = document.getElementById('loading-screen');

// Initialisiert den Pokédex.
async function init() {
    loadingScreenRef.hidden = false;

    try {
        await loadPokemonBatch();
        console.log(pokemons);
    } catch (error) {
        console.error(error);
    } finally {
        loadingScreenRef.hidden = true;
    }
}

// Lädt weitere Pokémon und speichert diese im Array.
async function loadPokemonBatch() {
    const batch = await fetchPokemonBatch(offset);

    pokemons.push(...batch.pokemons);
    offset += batch.pokemons.length;
    hasMore = batch.hasMore;
}

document.addEventListener('DOMContentLoaded', () => {
    init();
});