// Gibt das offizielle Pokémon-Bild zurück.
// Falls kein Artwork verfügbar ist, wird ein alternatives Bild verwendet.
function getPokemonCardImage(pokemon) {
    return pokemon.sprites.other['official-artwork'].front_default
        || pokemon.sprites.front_default
        || './assets/icons/pokeball.svg';
}

// Erstellt die HTML-Elemente für alle Typen eines Pokémon.
function getPokemonTypesTemplate(pokemon) {
    let typesHtml = '';

    for (const entry of pokemon.types) {
        typesHtml += /*html*/`
            <span class="pokemon-type">${entry.type.name}</span>
        `;
    }

    return typesHtml;
}
