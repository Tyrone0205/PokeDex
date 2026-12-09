// Formatiert die Pokémon-ID mit führenden Nullen.
function formatPokemonId(id) {
    return String(id).padStart(3, '0');
}

// Gibt das offizielle Pokémon-Bild zurück.
function getPokemonCardImage(pokemon) {
    return pokemon.sprites.other?.['official-artwork']?.front_default
        || pokemon.sprites.front_default
        || './assets/icons/pokeball.svg';
}

// Gibt das animierte Pokémon-Bild zurück.
function getPokemonDialogImage(pokemon) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return getPokemonCardImage(pokemon);
    }

    return pokemon.sprites.other?.showdown?.front_default
        || getPokemonCardImage(pokemon);
}

// Gibt das Shiny-Bild eines Pokémon zurück.
function getPokemonShinyImage(pokemon) {
    return pokemon.sprites.other?.['official-artwork']?.front_shiny
        || pokemon.sprites.front_shiny;
}

// Formatiert die Fähigkeiten eines Pokémon.
function getPokemonAbilities(pokemon) {
    return pokemon.abilities
        .map(entry => entry.ability.name.replaceAll('-', ' '))
        .join(', ');
}

// Formatiert die Namen der Basiswerte.
function formatStatName(name) {
    return name === 'hp' ? 'HP' : name.replaceAll('-', ' ');
}

// Setzt die Typen-Templates eines Pokémon zusammen.
function getPokemonTypesHtml(pokemon) {
    let typesHtml = '';

    for (const entry of pokemon.types) {
        typesHtml += getPokemonTypeTemplate(entry);
    }

    return typesHtml;
}

// Setzt die Statistik-Templates eines Pokémon zusammen.
function getPokemonStatsHtml(pokemon) {
    let statsHtml = '';

    for (const entry of pokemon.stats) {
        statsHtml += getPokemonStatTemplate(entry);
    }

    return statsHtml;
}

// Setzt die Templates weiterer Entwicklungsstufen zusammen.
function getEvolutionChildrenHtml(node) {
    return node.evolutions.map(getEvolutionNodeTemplate).join('');
}

// Gibt das Bild einer Entwicklungsstufe zurück.
function getEvolutionImage(node) {
    return node.pokemon
        ? getPokemonCardImage(node.pokemon)
        : './assets/icons/pokeball.svg';
}