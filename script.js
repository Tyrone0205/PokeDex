const pokemons = [];

let offset = 0;
let hasMore = true;
let isLoading = false;

const loadingScreenRef = document.getElementById('loading-screen');
const pokemonListRef = document.getElementById('pokemon-list');
const loadMoreButtonRef = document.getElementById('load-more-button');
const searchFeedbackRef = document.getElementById('search-feedback');

// Initialisiert den Pokédex.
async function init() {
    loadingScreenRef.hidden = false;

    try {
        await loadPokemonBatch();
        renderPokemonCards();
    } catch (error) {
        console.error(error);
    } finally {
        loadingScreenRef.hidden = true;
    }
}

// Lädt weitere Pokémon und speichert diese im globalen Array.
async function loadPokemonBatch() {
    const batch = await fetchPokemonBatch(offset);

    pokemons.push(...batch.pokemons);

    // Erhöht den Offset um die Anzahl der neu geladenen Pokémon,
    // damit diese bei der nächsten API-Abfrage übersprungen werden.
    offset += batch.pokemons.length;

    // Aktualisiert den Zustand, ob weitere Pokémon verfügbar sind.
    hasMore = batch.hasMore;
}


// Rendert alle übergebenen Pokémon mithilfe der HTML-Templates.
function renderPokemonCards(pokemonCollection = pokemons) {
    let cardsHtml = '';

    for (const pokemon of pokemonCollection) {
        cardsHtml += getPokemonCardTemplate(pokemon);
    }

    pokemonListRef.innerHTML = cardsHtml;
}

// Initialisiert den Pokédex, sobald der DOM vollständig aufgebaut ist.
document.addEventListener('DOMContentLoaded', init);