## JavaScript-Funktionen

### script.js – Anwendungssteuerung

| Funktion | Aufgabe |
| --- | --- |
| `init()` | Initialisiert die Anwendung und registriert die EventListener. |
| `setLoading()` | Aktualisiert den regulären Ladezustand. |
| `updateLoadingUI()` | Steuert Loading-Screen, Suchfeld und Load-More-Button. |
| `loadMorePokemons()` | Startet das Laden weiterer Pokémon. |
| `loadPokemonBatch()` | Speichert neue Pokémon und aktualisiert Offset und hasMore. |
| `renderPokemonCards()` | Rendert die übergebene Pokémon-Sammlung. |


### api.js – API-Kommunikation

| Funktion | Aufgabe |
| --- | --- |
| `fetchData()` | Ruft Daten aus dem Cache oder von der API ab. |
| `fetchPokemonList()` | Lädt eine Liste mit Pokémon-Namen und URLs. |
| `fetchPokemonBatch()` | Lädt einen vollständigen Pokémon-Block. |
| `fetchPokemonDetails()` | Ruft mehrere Pokémon-Detaildaten parallel ab. |
| `fetchAllPokemonNames()` | Lädt sämtliche Namen und URLs für die globale Suche. |
| `fetchPokemonEvolution()` | Ruft die Entwicklungskette eines Pokémon ab. |
| `fetchEvolutionNode()` | Verarbeitet die einzelnen Entwicklungsstufen rekursiv. |


### search.js – Live-Suche

| Funktion | Aufgabe |
| --- | --- |
| `initPokemonSearch()` | Registriert den Input-EventListener. |
| `getSearchValue()` | Liest und bereinigt den Suchbegriff. |
| `handleSearchInput()` | Überprüft die Eingabe und verwaltet den Debounce-Timer. |
| `preparePokemonSearch()` | Bereitet die Benutzeroberfläche für die Suche vor. |
| `searchPokemons()` | Führt die Suche aus und überprüft die Request-ID. |
| `findPokemonMatches()` | Filtert Pokémon-Namen und lädt die passenden Detaildaten. |
| `renderSearchResults()` | Speichert und rendert die Suchergebnisse. |
| `resetPokemonSearch()` | Stellt die ursprüngliche Pokémon-Liste wieder her. |
| `getVisiblePokemons()` | Gibt die regulären Pokémon oder die Suchergebnisse zurück. |


### dialog.js – Dialogsteuerung

| Funktion | Aufgabe |
| --- | --- |
| `initPokemonDialog()` | Registriert die EventListener des Dialogs. |
| `openPokemonDialog()` | Ermittelt das ausgewählte Pokémon und öffnet den Dialog. |
| `renderPokemonDialog()` | Rendert das Pokémon innerhalb des Dialogs. |
| `changeDialogPokemon()` | Navigiert zum vorherigen oder nächsten Pokémon. |
| `closePokemonDialog()` | Schließt den Dialog. |
| `handleDialogBackdropClick()` | Schließt den Dialog bei einem Hintergrundklick. |
| `handleDialogTabClick()` | Wechselt den aktiven Tab. |
| `updateDialogTabs()` | Aktualisiert den Zustand der Tab-Buttons. |
| `renderDialogTab()` | Rendert den ausgewählten Informationsbereich. |
| `renderEvolutionTab()` | Lädt und rendert die Entwicklungskette bei Bedarf. |


### helper.js – Hilfsfunktionen

| Funktion | Aufgabe |
| --- | --- |
| `formatPokemonId()` | Formatiert IDs mit führenden Nullen. |
| `getPokemonCardImage()` | Ermittelt das statische Pokémon-Bild. |
| `getPokemonDialogImage()` | Ermittelt das animierte Pokémon-Bild oder ein Ersatzbild. |
| `getPokemonShinyImage()` | Ermittelt das Shiny-Bild. |
| `getPokemonAbilities()` | Formatiert die Fähigkeiten. |
| `formatStatName()` | Formatiert die Namen der Basiswerte. |
| `getPokemonTypesHtml()` | Setzt die Typen-Templates zusammen. |
| `getPokemonStatsHtml()` | Setzt die Statistik-Templates zusammen. |
| `getEvolutionChildrenHtml()` | Setzt die Templates weiterer Entwicklungsstufen zusammen. |
| `getEvolutionImage()` | Ermittelt das Bild einer Entwicklungsstufe. |


### templates.js – HTML-Templates

| Funktion | Aufgabe |
| --- | --- |
| `getPokemonTypeTemplate()` | Erstellt einen einzelnen Pokémon-Typ. |
| `getPokemonCardTemplate()` | Erstellt eine Pokémon-Karte. |
| `getPokemonDialogTemplate()` | Erstellt die Dialogstruktur. |
| `getPokemonStatTemplate()` | Erstellt einen einzelnen Basiswert. |
| `getNoMatchTemplate()` | Erstellt die Meldung bei einer erfolglosen Suche. |
| `getDialogTabsTemplate()` | Erstellt die Tab-Navigation. |
| `getPokemonAboutTemplate()` | Erstellt den About-Bereich. |
| `getPokemonShinyTemplate()` | Erstellt den Shiny-Vergleich. |
| `getEvolutionNodeTemplate()` | Erstellt eine einzelne Entwicklungsstufe. |
| `getEvolutionTemplate()` | Erstellt den vollständigen Entwicklungsbaum. |
| `getDialogTabTemplate()` | Gibt das Template des aktiven Tabs zurück. |


## Application Behaviour

### Initialisierung und Load More

```text
init()
    ├── initPokemonDialog()
    ├── initPokemonSearch()
    └── loadMorePokemons()
            ↓
        loadPokemonBatch()
            ↓
        fetchPokemonBatch()
            ├── fetchPokemonList()
            └── fetchPokemonDetails()
                    ↓
                fetchData()
            ↓
        renderPokemonCards()
```

Beim Start werden die ersten 20 Pokémon geladen.
Beim Klick auf Load More wird derselbe Ladeprozess
mit dem aktualisierten Offset erneut ausgeführt.


### Rendering der Pokémon-Karten

```text
renderPokemonCards()
    ↓
getPokemonCardTemplate()
    ├── formatPokemonId()
    ├── getPokemonCardImage()
    └── getPokemonTypesHtml()
            ↓
        getPokemonTypeTemplate()
    ↓
pokemonListRef.innerHTML
```

Die Helper-Funktionen bereiten die Daten auf.
Die Templates erzeugen das HTML, welches anschließend
in den DOM eingefügt wird.


### Live-Suche

```text
handleSearchInput()
    ├── getSearchValue()
    ├── preparePokemonSearch()
    └── setTimeout() – 400 ms
            ↓
        searchPokemons()
            ↓
        findPokemonMatches()
            ├── fetchAllPokemonNames()
            ├── filter() und includes()
            └── fetchPokemonDetails()
            ↓
        renderSearchResults()
            ↓
        renderPokemonCards(searchResults)
```

Ab drei Zeichen wird nach einer Eingabepause von
400 Millisekunden die globale Suche gestartet.

Die Namensliste wird gefiltert und anschließend werden
nur die Detaildaten der passenden Pokémon geladen.

Bei weniger als drei Zeichen wird über
resetPokemonSearch() die ursprüngliche Liste gerendert.


### Dialog öffnen und navigieren

```text
openPokemonDialog()
    ↓
getVisiblePokemons()
    ↓
currentPokemonIndex ermitteln
    ↓
renderPokemonDialog()
    ├── getPokemonDialogTemplate()
    └── renderDialogTab()
    ↓
showModal()
```

Bei der Navigation wird changeDialogPokemon()
aufgerufen, der Index verändert und der Dialog
erneut gerendert.

getVisiblePokemons() stellt sicher, dass innerhalb
der regulären Pokémon-Liste oder der aktuellen
Suchergebnisse navigiert wird.


### Dialog-Tabs

```text
handleDialogTabClick()
    ↓
renderDialogTab()
    ├── updateDialogTabs()
    └── getDialogTabTemplate()
            ├── getPokemonAboutTemplate()
            ├── getPokemonStatsHtml()
            ├── getPokemonShinyTemplate()
            └── Evolution-Loading-Template
```

Der ausgewählte Tab wird in activeDialogTab gespeichert.
About, Base Stats und Shiny verwenden bereits
vorhandene Pokémon-Daten.

Beim Evolution-Tab werden zusätzliche Daten geladen.


### Evolution Chain

```text
renderDialogTab()
    ↓
renderEvolutionTab()
    ↓
fetchPokemonEvolution()
    ↓
fetchEvolutionNode()
    ↓
getEvolutionTemplate()
    ↓
getEvolutionNodeTemplate()
    ↓
getEvolutionChildrenHtml()
```

Die Entwicklungskette wird erst bei Bedarf geladen
und rekursiv verarbeitet.

Dadurch können auch Pokémon mit mehreren möglichen
Entwicklungen dargestellt werden.


### Caching

```text
fetchData(url)
    ├── URL im Cache vorhanden
    │       └── Gespeicherte Daten zurückgeben
    │
    └── URL nicht im Cache vorhanden
            ├── API-Abfrage durchführen
            ├── Daten in der Map speichern
            └── Daten zurückgeben
```

Alle API-Funktionen verwenden fetchData() und greifen
dadurch auf denselben Cache zu.


## Zusammenspiel der Komponenten

```text
PokéAPI
    ↕
api.js ↔ apiCache
    ↕
script.js / search.js / dialog.js
    ↓
templates.js ↔ helper.js
    ↓
HTML / DOM
    ↓
CSS
```

- api.js stellt die benötigten Daten bereit.
- script.js koordiniert die Anwendung und das Rendering.
- search.js verwaltet die Suchfunktion.
- dialog.js verwaltet die Detailansicht.
- helper.js verarbeitet und formatiert Daten.
- templates.js erzeugt die HTML-Strukturen.
- CSS übernimmt die visuelle Darstellung.