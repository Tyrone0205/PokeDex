const MIN_SEARCH_LENGTH = 3;

let searchResults = null;

const searchFormRef = document.getElementById('search-form');
const searchInputRef = document.getElementById('search-input');
const searchButtonRef = document.getElementById('search-button');

// Registriert die EventListener für die Suchfunktion.
function initPokemonSearch() {
    searchInputRef.addEventListener('input', handleSearchInput);
    searchFormRef.addEventListener('submit', searchPokemons);
}

// Entfernt äußere Leerzeichen und wandelt die Eingabe in Kleinbuchstaben um.
function getSearchValue() {
    return searchInputRef.value.trim().toLowerCase();
}

// Aktiviert die Suche erst ab drei Zeichen und außerhalb eines Ladevorgangs.
function updateSearchButton() {
    searchButtonRef.disabled =
        isLoading || getSearchValue().length < MIN_SEARCH_LENGTH;
}


// Reagiert auf Änderungen innerhalb des Suchfeldes.
function handleSearchInput() {
    updateSearchButton();

    if (!isLoading && getSearchValue() === '') {
        resetPokemonSearch();
    }
}

// Führt die globale Pokémon-Suche aus.
async function searchPokemons(event) {
    event.preventDefault();
    const searchValue = getSearchValue();
    if (isLoading || searchValue.length < MIN_SEARCH_LENGTH) return;
    setLoading(true);
    try {
        renderSearchResults(await findPokemonMatches(searchValue));
    } catch (error) {
        console.error(error);
        searchFeedbackRef.textContent = 'Could not search Pokémon.';
    } finally {
        setLoading(false);
    }
}

// Filtert sämtliche Pokémon-Namen anhand des Suchbegriffs.
// Die Detaildaten werden ausschließlich für passende Pokémon abgerufen.
async function findPokemonMatches(searchValue) {
    const pokemonNames = await fetchAllPokemonNames();

    const matches = pokemonNames.filter(
        pokemon => pokemon.name.includes(searchValue)
    );

    return await fetchPokemonDetails(matches);
}

// Speichert und rendert die aktuellen Suchergebnisse.
function renderSearchResults(results) {
    searchResults = results;
    renderPokemonCards(searchResults);

    searchFeedbackRef.innerHTML =
        results.length === 0 ? getNoMatchTemplate() : '';
}

// Setzt die Suche zurück und zeigt die regulär geladenen Pokémon an.
function resetPokemonSearch() {
    searchResults = null;
    searchFeedbackRef.innerHTML = '';

    renderPokemonCards();
    setLoading(false);
}

// Gibt die aktuell dargestellte Pokémon-Sammlung zurück.
function getVisiblePokemons() {
    return searchResults ?? pokemons;
}