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