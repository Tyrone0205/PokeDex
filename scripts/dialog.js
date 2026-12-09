let currentPokemonIndex = -1;
let activeDialogTab = 'about';

const pokemonDialogRef = document.getElementById('pokemon-dialog');
const dialogContentRef = document.getElementById('dialog-content');
const closeDialogButtonRef = document.getElementById('close-dialog-button');
const prevButtonRef = document.getElementById('prev-button');
const nextButtonRef = document.getElementById('next-button');
const dialogCounterRef = document.getElementById('dialog-counter');

// Registriert die EventListener der Dialogsteuerung.
function initPokemonDialog() {
    pokemonListRef.addEventListener('click', openPokemonDialog);
    closeDialogButtonRef.addEventListener('click', closePokemonDialog);
    prevButtonRef.addEventListener('click', () => changeDialogPokemon(-1));
    nextButtonRef.addEventListener('click', () => changeDialogPokemon(1));
    dialogContentRef.addEventListener('click', handleDialogTabClick);
    pokemonDialogRef.addEventListener('click', handleDialogBackdropClick);
}

// Öffnet den Dialog des ausgewählten Pokémon.
function openPokemonDialog(event) {
    const cardRef = event.target.closest('[data-id="card"]');
    if (!cardRef || isLoading || isSearching) return;

    const pokemonId = Number(cardRef.dataset.pokemonId);
    currentPokemonIndex = getVisiblePokemons().findIndex(
        pokemon => pokemon.id === pokemonId
    );
    if (currentPokemonIndex === -1) return;
    activeDialogTab = 'about';
    renderPokemonDialog();
    pokemonDialogRef.showModal();
}

// Rendert das aktuell ausgewählte Pokémon.
function renderPokemonDialog() {
    const visiblePokemons = getVisiblePokemons();
    const pokemon = visiblePokemons[currentPokemonIndex];

    pokemonDialogRef.dataset.type = pokemon.types[0].type.name;
    dialogContentRef.innerHTML = getPokemonDialogTemplate(pokemon);
    dialogContentRef.scrollTop = 0;

    dialogCounterRef.textContent =
        `${currentPokemonIndex + 1} / ${visiblePokemons.length}`;

    renderDialogTab();
}

// Navigiert zwischen den aktuell dargestellten Pokémon.
function changeDialogPokemon(direction) {
    const visiblePokemons = getVisiblePokemons();
    if (!pokemonDialogRef.open || visiblePokemons.length === 0) return;

    currentPokemonIndex =
        (currentPokemonIndex + direction + visiblePokemons.length)
        % visiblePokemons.length;

    renderPokemonDialog();
}

// Schließt die Pokémon-Detailansicht.
function closePokemonDialog() {
    pokemonDialogRef.close();
}

// Schließt den Dialog bei einem Klick auf den Hintergrund.
function handleDialogBackdropClick(event) {
    if (event.target === pokemonDialogRef) {
        closePokemonDialog();
    }
}

// Wechselt den aktiven Dialogbereich.
function handleDialogTabClick(event) {
    const tabRef = event.target.closest('[data-tab]');
    if (!tabRef || activeDialogTab === tabRef.dataset.tab) return;

    activeDialogTab = tabRef.dataset.tab;
    renderDialogTab();
}

// Aktualisiert die Zustände der Tab-Buttons.
function updateDialogTabs() {
    const tabs = dialogContentRef.querySelectorAll('[data-tab]');

    for (const tab of tabs) {
        const isActive = tab.dataset.tab === activeDialogTab;
        tab.setAttribute('aria-pressed', String(isActive));
    }
}

// Rendert den aktiven Dialogbereich.
function renderDialogTab() {
    const pokemon = getVisiblePokemons()[currentPokemonIndex];
    const tabContentRef = document.getElementById('dialog-tab-content');

    updateDialogTabs();
    tabContentRef.innerHTML = getDialogTabTemplate(pokemon, activeDialogTab);

    if (activeDialogTab === 'evolution') {
        renderEvolutionTab(pokemon, tabContentRef);
    }
}

// Lädt und rendert die Entwicklungskette bei Bedarf.
async function renderEvolutionTab(pokemon, tabContentRef) {
    const loadingRef = tabContentRef.querySelector('.evolution-loading');
    try {
        const evolution = await fetchPokemonEvolution(pokemon);
        if (!loadingRef.isConnected || !pokemonDialogRef.open) return;
        tabContentRef.innerHTML = getEvolutionTemplate(evolution);
    } catch (error) {
        console.error(error);
        if (loadingRef.isConnected && pokemonDialogRef.open) {
            tabContentRef.textContent = 'Could not load evolution.';
        }
    }
}