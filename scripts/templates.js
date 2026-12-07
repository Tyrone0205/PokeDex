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

// Erstellt das HTML-Template einer einzelnen Pokémon-Karte.
function getPokemonCardTemplate(pokemon) {
    return /*html*/`
        <li>
            <button type="button" class="pokemon-card" data-id="card"
                data-pokemon-id="${pokemon.id}" data-type="${pokemon.types[0].type.name}" aria-label="View ${pokemon.name}">
                <span class="pokemon-id">#${String(pokemon.id).padStart(3, '0')}</span>
                <span class="pokemon-name">${pokemon.name}</span>
                <span class="pokemon-card-content">
                    <span class="pokemon-types">${getPokemonTypesTemplate(pokemon)}</span>
                    <img data-id="card-image" src="${getPokemonCardImage(pokemon)}" alt="">
                </span>
            </button>
        </li>`;
}

// Gibt das animierte Pokémon-Bild oder ein statisches Ersatzbild zurück.
function getPokemonDialogImage(pokemon) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return getPokemonCardImage(pokemon);
    }

    return pokemon.sprites.other?.showdown?.front_default
        || getPokemonCardImage(pokemon);
}