const pokemons = [];

let offset = 0;
let hasMore = true;
let isLoading = false;

const loadingScreenRef = document.getElementById('loading-screen');
const pokemonListRef = document.getElementById('pokemon-list');
const loadMoreButtonRef = document.getElementById('load-more-button');
const searchFeedbackRef = document.getElementById('search-feedback');

// Initialisiert den Pokédex und registriert die EventListener.
async function init() {
    loadMoreButtonRef.addEventListener('click', loadMorePokemons);
    initPokemonDialog();
    initPokemonSearch();

    await loadMorePokemons();
}

// Aktualisiert den regulären Ladezustand.
function setLoading(loading) {
    isLoading = loading;
    updateLoadingUI();
}

// Aktualisiert die Oberfläche anhand der Lade- und Suchzustände.
function updateLoadingUI() {
    const busy = isLoading || isSearching;

    loadingScreenRef.hidden = !busy;
    loadMoreButtonRef.disabled = busy || !hasMore;
    loadMoreButtonRef.hidden = searchResults !== null;
    searchInputRef.disabled = isLoading;
}

// Lädt weitere Pokémon und aktualisiert die Listenansicht.
async function loadMorePokemons() {
    if (isLoading || isSearching || !hasMore || searchResults !== null) return;
    setLoading(true);
    searchFeedbackRef.textContent = '';
    try {
        await loadPokemonBatch();
        renderPokemonCards();
    } catch (error) {
        console.error(error);
        searchFeedbackRef.textContent = 'Could not load Pokémon.';
    } finally {
        setLoading(false);
    }
}

// Lädt und speichert den nächsten Pokémon-Block.
async function loadPokemonBatch() {
    const batch = await fetchPokemonBatch(offset);

    pokemons.push(...batch.pokemons);
    offset += batch.pokemons.length;
    hasMore = batch.hasMore;
}

// Rendert die übergebene Pokémon-Sammlung.
function renderPokemonCards(pokemonCollection = pokemons) {
    let cardsHtml = '';

    for (const pokemon of pokemonCollection) {
        cardsHtml += getPokemonCardTemplate(pokemon);
    }

    pokemonListRef.innerHTML = cardsHtml;
}

// Initialisiert den Pokédex nach dem Aufbau des DOM.
document.addEventListener('DOMContentLoaded', init);