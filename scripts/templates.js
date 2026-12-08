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

// Erstellt das HTML-Template der Pokémon-Detailansicht.
function getPokemonDialogTemplate(pokemon) {
    return /*html*/`
        <div class="dialog-hero">
            <span class="dialog-pokemon-id">#${String(pokemon.id).padStart(3, '0')}</span>
            <h2 class="dialog-pokemon-name">${pokemon.name}</h2>
            <div class="pokemon-types">${getPokemonTypesTemplate(pokemon)}</div>
            <img class="dialog-pokemon-image" data-id="dialog-image"
                src="${getPokemonDialogImage(pokemon)}" alt="${pokemon.name}">
        </div>
        <section class="dialog-details">
            ${getDialogTabsTemplate()}
            <div id="dialog-tab-content" class="dialog-tab-content"></div>
        </section>`;
}

// Gibt das animierte Pokémon-Bild oder ein statisches Ersatzbild zurück.
function getPokemonDialogImage(pokemon) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return getPokemonCardImage(pokemon);
    }

    return pokemon.sprites.other?.showdown?.front_default
        || getPokemonCardImage(pokemon);
}

// Erstellt die HTML-Elemente für sämtliche Basiswerte eines Pokémon.
function getPokemonStatsTemplate(pokemon) {
    let statsHtml = '';

    for (const entry of pokemon.stats) {
        statsHtml += /*html*/`
            <div class="pokemon-stat">
                <span>${entry.stat.name.replaceAll('-', ' ')}</span>
                <span>${entry.base_stat}</span>
                <progress value="${entry.base_stat}" max="255"
                    aria-label="${entry.stat.name}"></progress>
            </div>`;
    }
    return statsHtml;
}

// Erstellt die Meldung für eine erfolglose Pokémon-Suche.
function getNoMatchTemplate() {
    return /*html*/`
        <p class="not-found" data-id="not-found">
            No match found.
        </p>
    `;
}

// Erstellt die Navigation zwischen den verschiedenen Dialogbereichen.
function getDialogTabsTemplate() {
    return /*html*/`
        <div class="dialog-tabs" role="group" aria-label="Pokémon information">
            <button type="button" data-tab="about" aria-label="About" aria-pressed="true">About</button>
            <button type="button" data-tab="stats" aria-label="Base Stats" aria-pressed="false">Base Stats</button>
            <button type="button" data-tab="evolution" aria-label="Evolution" aria-pressed="false">Evolution</button>
            <button type="button" data-tab="shiny" aria-label="Shiny" aria-pressed="false">Shiny</button>
        </div>`;
}

// Gibt die Fähigkeiten des Pokémon als formatierten String zurück.
function getPokemonAbilities(pokemon) {
    return pokemon.abilities
        .map(entry => entry.ability.name.replaceAll('-', ' '))
        .join(', ');
}

// Erstellt die allgemeinen Informationen des Pokémon.
function getPokemonAboutTemplate(pokemon) {
    return /*html*/`
        <dl class="pokemon-about">
            <dt>Height</dt>
            <dd>${pokemon.height / 10} m</dd>
            <dt>Weight</dt>
            <dd>${pokemon.weight / 10} kg</dd>
            <dt>Base Experience</dt>
            <dd>${pokemon.base_experience ?? 'Unknown'} XP</dd>
            <dt>Abilities</dt>
            <dd class="pokemon-abilities">${getPokemonAbilities(pokemon)}</dd>
        </dl>`;
}

// Gibt das Shiny-Bild des Pokémon zurück, sofern vorhanden.
function getPokemonShinyImage(pokemon) {
    return pokemon.sprites.other?.['official-artwork']?.front_shiny
        || pokemon.sprites.front_shiny;
}

// Erstellt den Vergleich zwischen normalem und Shiny-Pokémon.
function getPokemonShinyTemplate(pokemon) {
    const shinyImage = getPokemonShinyImage(pokemon);
    return /*html*/`
        <div class="shiny-comparison">
            <figure>
                <img src="${getPokemonCardImage(pokemon)}" alt="Normal ${pokemon.name}">
                <figcaption>Normal</figcaption>
            </figure>
            <figure>
                ${shinyImage ? `<img src="${shinyImage}" alt="Shiny ${pokemon.name}">` : '<p>Not available</p>'}
                <figcaption>Shiny</figcaption>
            </figure>
        </div>`;
}

// Erstellt das Template eines Pokémon innerhalb des Entwicklungsbaums.
function getEvolutionNodeTemplate(node) {
    const children = node.evolutions.map(getEvolutionNodeTemplate).join('');
    const image = node.pokemon ? getPokemonCardImage(node.pokemon) : './assets/icons/pokeball.svg';

    return /*html*/`
        <li class="evolution-node">
            <figure>
                <img src="${image}" alt="${node.name}">
                <figcaption>${node.name}</figcaption>
            </figure>
            ${children ? `<ul>${children}</ul>` : ''}
        </li>`;
}


// Erstellt den vollständigen Entwicklungsbaum.
function getEvolutionTemplate(evolution) {
    if (!evolution) return '<p>No evolution data available.</p>';

    return /*html*/`
        <ul class="evolution-tree">
            ${getEvolutionNodeTemplate(evolution)}
        </ul>`;
}

// Gibt den HTML-Inhalt des ausgewählten Dialogbereichs zurück.
function getDialogTabTemplate(pokemon, tab) {
    switch (tab) {
        case 'about':
            return getPokemonAboutTemplate(pokemon);
        case 'stats':
            return getPokemonStatsTemplate(pokemon);
        case 'shiny':
            return getPokemonShinyTemplate(pokemon);
        case 'evolution':
            return '<p class="evolution-loading" role="status">Loading evolution...</p>';
        default:
            return '';
    }
}