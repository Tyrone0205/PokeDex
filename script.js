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