// Erstellt das Template eines Pokémon-Typs.
function getPokemonTypeTemplate(entry) {
    return /*html*/`
        <span class="pokemon-type">${entry.type.name}</span>
    `;
}

// Erstellt das Template einer Pokémon-Karte.
function getPokemonCardTemplate(pokemon) {
    return /*html*/`
        <li>
            <button type="button" class="pokemon-card" data-id="card"
                data-pokemon-id="${pokemon.id}" data-type="${pokemon.types[0].type.name}" aria-label="View ${pokemon.name}">
                <span class="pokemon-id">#${formatPokemonId(pokemon.id)}</span>
                <span class="pokemon-name">${pokemon.name}</span>
                <span class="pokemon-card-content">
                    <span class="pokemon-types">${getPokemonTypesHtml(pokemon)}</span>
                    <img data-id="card-image" src="${getPokemonCardImage(pokemon)}" alt="">
                </span>
            </button>
        </li>`;
}

// Erstellt das Template der Pokémon-Detailansicht.
function getPokemonDialogTemplate(pokemon) {
    return /*html*/`
        <div class="dialog-hero">
            <span class="dialog-pokemon-id">#${formatPokemonId(pokemon.id)}</span>
            <h2 class="dialog-pokemon-name">${pokemon.name}</h2>
            <div class="pokemon-types">${getPokemonTypesHtml(pokemon)}</div>
            <img class="dialog-pokemon-image" data-id="dialog-image"
                src="${getPokemonDialogImage(pokemon)}" alt="${pokemon.name}">
        </div>
        <section class="dialog-details">
            ${getDialogTabsTemplate()}
            <div id="dialog-tab-content" class="dialog-tab-content"></div>
        </section>`;
}

// Erstellt das Template eines einzelnen Basiswerts.
function getPokemonStatTemplate(entry) {
    return /*html*/`
        <div class="pokemon-stat">
            <span>${formatStatName(entry.stat.name)}</span>
            <span>${entry.base_stat}</span>
            <progress value="${entry.base_stat}" max="255"
                aria-label="${entry.stat.name}"></progress>
        </div>`;
}

// Erstellt die Meldung für eine erfolglose Suche.
function getNoMatchTemplate() {
    return /*html*/`
        <p class="not-found" data-id="not-found">
            No match found.
        </p>`;
}

// Erstellt die Navigation der Dialogbereiche.
function getDialogTabsTemplate() {
    return /*html*/`
        <div class="dialog-tabs" role="group" aria-label="Pokémon information">
            <button type="button" data-tab="about" aria-label="About" aria-pressed="true">About</button>
            <button type="button" data-tab="stats" aria-label="Base Stats" aria-pressed="false">Base Stats</button>
            <button type="button" data-tab="evolution" aria-label="Evolution" aria-pressed="false">Evolution</button>
            <button type="button" data-tab="shiny" aria-label="Shiny" aria-pressed="false">Shiny</button>
        </div>`;
}

// Erstellt das Template der allgemeinen Pokémon-Informationen.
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

// Erstellt den Normal- und Shiny-Vergleich.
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

// Erstellt das Template einer Entwicklungsstufe.
function getEvolutionNodeTemplate(node) {
    const children = getEvolutionChildrenHtml(node);

    return /*html*/`
        <li class="evolution-node">
            <figure>
                <img src="${getEvolutionImage(node)}" alt="${node.name}">
                <figcaption>${node.name}</figcaption>
            </figure>
            ${children ? `<ul>${children}</ul>` : ''}
        </li>`;
}

// Erstellt das Template des Entwicklungsbaums.
function getEvolutionTemplate(evolution) {
    if (!evolution) return '<p>No evolution data available.</p>';

    return /*html*/`
        <ul class="evolution-tree">
            ${getEvolutionNodeTemplate(evolution)}
        </ul>`;
}

// Gibt das Template des aktiven Dialogbereichs zurück.
function getDialogTabTemplate(pokemon, tab) {
    switch (tab) {
        case 'about':
            return getPokemonAboutTemplate(pokemon);
        case 'stats':
            return getPokemonStatsHtml(pokemon);
        case 'shiny':
            return getPokemonShinyTemplate(pokemon);
        case 'evolution':
            return '<p class="evolution-loading" role="status">Loading evolution...</p>';
        default:
            return '';
    }
}