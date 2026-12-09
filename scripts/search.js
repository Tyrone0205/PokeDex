const MIN_SEARCH_LENGTH = 3;
const SEARCH_DELAY = 400;

let searchResults = null;
let isSearching = false;
let searchTimeout;
let searchRequestId = 0;

const searchInputRef = document.getElementById('search-input');

// Registriert den EventListener für die Live-Suche.
function initPokemonSearch() {
    searchInputRef.addEventListener('input', handleSearchInput);
}

// Bereinigt den Suchbegriff.
function getSearchValue() {
    return searchInputRef.value.trim().toLowerCase();
}

// Startet die Suche nach einer kurzen Eingabepause.
function handleSearchInput() {
    if (isLoading) return;
    clearTimeout(searchTimeout);
    const searchValue = getSearchValue();
    const requestId = ++searchRequestId;
    if (searchValue.length < MIN_SEARCH_LENGTH) {
        resetPokemonSearch();
        return;
    }
    preparePokemonSearch();
    searchTimeout = setTimeout(
        () => searchPokemons(searchValue, requestId), SEARCH_DELAY
    );
}

// Bereitet die Oberfläche für die Suche vor.
function preparePokemonSearch() {
    isSearching = true;
    searchResults = [];
    pokemonListRef.innerHTML = '';
    searchFeedbackRef.textContent = '';
    updateLoadingUI();
}

// Führt die aktuelle Pokémon-Suche aus.
async function searchPokemons(searchValue, requestId) {
    try {
        const results = await findPokemonMatches(searchValue, requestId);
        if (requestId === searchRequestId) renderSearchResults(results);
    } catch (error) {
        if (requestId !== searchRequestId) return;
        console.error(error);
        searchFeedbackRef.textContent = 'Could not search Pokémon.';
    } finally {
        if (requestId === searchRequestId) {
            isSearching = false;
            updateLoadingUI();
        }
    }
}

// Filtert Pokémon-Namen und lädt die passenden Detaildaten.
async function findPokemonMatches(searchValue, requestId) {
    const pokemonNames = await fetchAllPokemonNames();
    if (requestId !== searchRequestId) return [];

    const matches = pokemonNames.filter(
        pokemon => pokemon.name.includes(searchValue)
    );

    return await fetchPokemonDetails(matches);
}

// Speichert und rendert die Suchergebnisse.
function renderSearchResults(results) {
    searchResults = results;
    renderPokemonCards(searchResults);

    searchFeedbackRef.innerHTML =
        results.length === 0 ? getNoMatchTemplate() : '';
}

// Stellt die reguläre Pokémon-Liste wieder her.
function resetPokemonSearch() {
    searchResults = null;
    isSearching = false;
    searchFeedbackRef.innerHTML = '';
    renderPokemonCards();
    updateLoadingUI();
}

// Gibt die aktuell dargestellte Pokémon-Sammlung zurück.
function getVisiblePokemons() {
    return searchResults ?? pokemons;
}