import { useState, useEffect, useMemo, useRef, } from 'react';
import { Route, Routes, useLocation, } from "react-router";
import './App.css'
import Header from "./Header.jsx";
import PokemonCard from "./PokemonCard.jsx";
import Footer from "./Footer.jsx";
import CatalogHint from "./CatalogHint.jsx";
import Section from "./Section.jsx";
import PracticeCounter from "./PracticeCounter.jsx";
import filterRoster from "./filterRoster.jsx";
import TrainerNote from "./TrainerNote.jsx";
import TeamSummary from "./TeamSummary.jsx";
import PokemonPage, { MissingPage } from "./PokemonPage.jsx";
import useTeam from "./useTeam.jsx";
/* const STORAGE_KEY = "selectedMons"; */
const NOTE_KEY = "notePokemon";
import usePokemonData, { readAllCachedPokemon } from "./PokemonData.jsx";
import TeamPage from "./TeamPage.jsx";

const GEN_LIST = [
  { id: 1, name: "Gen 1", region: "Kanto", start: 1, end: 151 },
  { id: 2, name: "Gen 2", region: "Johto", start: 152, end: 251 },
  { id: 3, name: "Gen 3", region: "Hoenn", start: 252, end: 386 },
  { id: 4, name: "Gen 4", region: "Sinnoh", start: 387, end: 493 },
  { id: 5, name: "Gen 5", region: "Unova", start: 494, end: 649 },
  { id: 6, name: "Gen 6", region: "Kalos", start: 650, end: 721 },
  { id: 7, name: "Gen 7", region: "Alola", start: 722, end: 809 },
  { id: 8, name: "Gen 8", region: "Galar & Hisui", start: 810, end: 905 },
  { id: 9, name: "Gen 9", region: "Paldea", start: 906, end: 1025 },
  { id: 10, name: "All Gen", region: "All Region", start: 1, end: 1025 },
];

function App() {

  /* const pokemon_array = [{
    id: 1, name: "Bulbasaur", type: "Grass",

    description: "A Grass-type starter Pokémon.", group: "Kanto Starters"
  }, {
    id: 4, name: "Charmander", type: "Fire",

    description: "A Fire-type starter Pokémon.", group: "Kanto Starters"
  }, {
    id: 7, name: "Squirtle", type: "Water",

    description: "A Water-type starter Pokémon.", group: "Kanto Starters"
  }, {
    id: 25, name: "Pikachu", type: "Electric",

    description: "An Electric-type hidden starter Pokémon.", group: "Other Kanto Pokémon"
  }, {
    id: 74, name: "Geodude", type: "Rock",

    description: "A Rock-type Pokémon. No legs. Reminder!DO NOT SKIP LEG DAY!", group: "Other Kanto Pokémon"
  }, {
    id: 133, name: "Eevee", type: "Normal",

    description: "A normal type that has many evolutions.", group: "Other Kanto Pokémon"
  },
  {
    id: 37, name: "Vulpix", type: "Fire",

    description: "FIREEEEE~", group: "Other Kanto Pokémon"
  },
  {
    id: 54, name: "Psyduck", type: "Water",

    description: "Panadol global brand ambassador.", group: "Other Kanto Pokémon"
  },
  {
    id: 1025, name: "Pecharunt", type: "Poison",

    description: "", group: "Other Kanto Pokémon"
  },
  ];


  const roster = [];
  pokemon_array.forEach(pokemon => {
    roster.push(pokemon);
  }); */

  /* const roster = [bulbasaur, charmander, squirtle, pikachu, geodude, eevee]; */
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("Pokédex number");
  const [selectedGenId, setSelectedGenId] = useState(1);
  const currentGen = GEN_LIST.find((g) => g.id === selectedGenId) ?? GEN_LIST[0];

  const { pokemonList, loading, error, retry } = usePokemonData(currentGen.id, currentGen.start, currentGen.end);
  const location = useLocation();
  const lastPokemonId = useRef(null);
  const previousPath = useRef(location.pathname);
  const rosterScrollY = useRef(0);

  // 1. Remember your scroll position while browsing the roster
  useEffect(() => {
    if (location.pathname !== "/") return;

    function handleScroll() {
      // Guard prevents a scroll reset during route transitions from overwriting the saved position
      if (window.location.pathname === "/") {
        rosterScrollY.current = window.scrollY;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  // 2. Handle entering "/pokemon/:id", entering "/team", and returning from "/team"
  useEffect(() => {
    const prev = previousPath.current;
    const current = location.pathname;
    previousPath.current = current;

    const pokemonMatch = current.match(/^\/pokemon\/(\d+)$/);
    if (pokemonMatch) {
      lastPokemonId.current = pokemonMatch[1];
      window.scrollTo(0, 0);
      return;
    }

    if (current === "/team") {
      lastPokemonId.current = null;
      window.scrollTo(0, 0);
      return;
    }

    if (current === "/" && prev === "/team") {
      const timer = setTimeout(() => {
        window.scrollTo({ top: rosterScrollY.current, behavior: "instant" });
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  // 3. When returning to "/" from "/pokemon/:id", scroll to that Pokémon card
  useEffect(() => {
    if (location.pathname !== "/" || loading || !lastPokemonId.current) return;

    const targetId = `pokemon-${lastPokemonId.current}`;
    const timer = setTimeout(() => {
      const card = document.getElementById(targetId);
      if (card) {
        card.scrollIntoView({ behavior: "instant", block: "center" });
      }
      lastPokemonId.current = null;
    }, 0);

    return () => clearTimeout(timer);
  }, [location.pathname, loading]);
  /* const [selectedIds, setSelectedIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) return saved.map(String);
    } catch {
      return [];
    }
  }); */

  const [notePokemonId, setNotePokemonId] = useState(
    () => localStorage.getItem(NOTE_KEY) || ""
  );

  /* useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
  }, [selectedIds]); */

  useEffect(() => {
    if (notePokemonId) localStorage.setItem(NOTE_KEY, notePokemonId);
    else localStorage.removeItem(NOTE_KEY);
  }, [notePokemonId]);

  function handleNotePokemonChange(id) {
    setNotePokemonId(id);
  }

  /* function togglePokemon(id) {
    const sid = String(id);
    setSelectedIds(prev =>
      prev.includes(sid) ? prev.filter(x => x !== sid) : [...prev, sid]
    );
    setNotePokemonId(prev => (prev === sid ? "" : sid));
  } */

  const {
    teamIds,
    captainId,
    editingTeamId,
    teamStatus,
    savedTeams,
    toggleMember,
    selectCaptain,
    selectSavedTeam,
    cancelEdit,
    clearTeam,
    saveTeam,
    deleteSavedTeam,
  } = useTeam();

  const allPokemonMap = useMemo(() => {
    const map = readAllCachedPokemon();
    pokemonList.forEach((p) => map.set(p.id, p));
    return map;
  }, [pokemonList]);

  const allPokemonList = useMemo(
    () => Array.from(allPokemonMap.values()).sort((a, b) => a.id - b.id),
    [allPokemonMap]
  );

  const members = teamIds.map(
    (id) => allPokemonMap.get(id) ?? { id, name: `Pokémon #${id}` }
  );
  const searchRoster = filterRoster(pokemonList, query, type, sort);
  const availableTypes = ["All", ...new Set(pokemonList.map((p) => p.type))].sort((a, b) =>
    a === "All" ? -1 : b === "All" ? 1 : a.localeCompare(b));

  function handleTogglePokemon(id) {
    toggleMember(id);
    const sid = String(id);
    setNotePokemonId(prev => (prev === sid ? "" : sid));
  }

  /* const [selected, setSelected] = useState(false);
      function toggleSelected() {
          setSelected(previous => !previous);
      } */

  /* function PersistentExample() {
    // Load initial value from localStorage (or fallback to '')
    const [text, setText] = useState(() => {
      return localStorage.getItem('mySavedText') || '';
    });
  
    // Automatically save to localStorage whenever 'text' changes
    useEffect(() => {
      localStorage.setItem('mySavedText', text);
    }, [text]); */

  /* return (
    <input
      value={text}
      onChange={(e) => setText(e.target.value)}
    />
  );
} */



  const rosterPage = (<main className="min-h-screen bg-slate-50 text-slate-900 pt-16">

    <div className="mx-auto max-w-6xl space-y-6 px-3 py-5 sm:px-6 sm:py-8">
      {/* <div className="text-slate-900">
        <PracticeCounter />
      </div> */}

      <div className="text-slate-800">
        <TeamSummary
          members={members}
          captainId={captainId}
          editingTeamId={editingTeamId}
          status={teamStatus}
          savedTeams={savedTeams}
          pokemonList={allPokemonList}
          onRemove={toggleMember}
          onSelectCaptain={selectCaptain}
          onSelectSaved={selectSavedTeam}
          onCancelEdit={cancelEdit}
          onClear={clearTeam}
          onSave={saveTeam}
          onDeleteSaved={deleteSavedTeam}
        />
      </div>


      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Search Pokémon
            <input
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900"
              placeholder="e.g. Pikachu"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </label>

          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Type
            <select
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900"
              value={type}
              onChange={e => setType(e.target.value)}
            >
              {availableTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Sort by
            <select
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              {["Pokédex number", "Name A–Z"].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Region
            <select
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900"
              value={selectedGenId}
              onChange={e => {
                setSelectedGenId(Number(e.target.value));
                setType("All");
              }}
            >
              {GEN_LIST.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} — {g.region}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p id="status" className="text-sm text-slate-600">
          {loading
            ? `Loading ${currentGen.region} Pokémon…`
            : searchRoster.length === 0
              ? "No Pokémon match these filters"
              : `Showing ${searchRoster.length} of ${pokemonList.length} Pokémon.`}
        </p>
      </div>



      {/* </div>
      <h1>Pokédex</h1>
      <p>Choose a Pokémon to see its details.</p>
      <nav aria-label="Main navigation">
        <Link to="/pokemon">Browse Pokémon</Link>
        <Link to="/about">About</Link>
      </nav>
      <div> */}


      {/* <Section title="Kanto Starters">
        <div id="gallery" className="mt-0 grid grid-cols-1 gap-4 md:grid-cols-3 ny-10">
          {searchRoster.filter(p => (p.group === "Kanto Starters")).map(pokemon => (
            <PokemonCard key={pokemon.id}
              pokemon={pokemon}
              isSelected={teamIds.includes(pokemon.id)}
              isCaptain={captainId === pokemon.id}
              onToggle={handleTogglePokemon} />
          ))}
        </div>
      </Section>
      <Section title="Other Kanto Pokémon">
        <div id="gallery" className="mt-0 grid grid-cols-1 gap-4 md:grid-cols-3 ny-10">
          {searchRoster.filter(p => (p.group === "Other Kanto Pokémon")).map(pokemon => (
            <PokemonCard key={pokemon.id}
              pokemon={pokemon}
              isSelected={teamIds.includes(pokemon.id)}
              isCaptain={captainId === pokemon.id}
              onToggle={handleTogglePokemon} />
          ))}
        </div>



      </Section> */}

      <Section title={`${currentGen.name} — ${currentGen.region}`}>
        {error && (
          <div className="text-red-700 space-y-2">
            <p role="alert">{error}</p>
            <button type="button" className="rounded border px-3 py-1" onClick={retry}>
              Try again
            </button>
          </div>
        )}

        {loading && <p role="status" className="text-slate-600">Loading {currentGen.region} Pokémon…</p>}

        {!loading && !error && (
          <div id="gallery" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {searchRoster.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                isSelected={teamIds.includes(pokemon.id)}
                isCaptain={captainId === pokemon.id}
                onToggle={handleTogglePokemon}
              />
            ))}
          </div>
        )}
      </Section>

      <Section id="trainer-note" className="text-slate-800" title="Trainer note">
        <TrainerNote
          pokemon_array={pokemonList}
          allPokemon={allPokemonList}
          selectedForNote={notePokemonId}
          onSelectForNote={handleNotePokemonChange} />
      </Section>

      {/* <CatalogHint /> */}
    </div>
  </main>

  );

  return (
    <div className="">
      <Header />
      <Routes>
        <Route path="/" element={rosterPage} />
        <Route path="/pokemon/:id" element={<PokemonPage roster={allPokemonList} />} />
        <Route path="/team" element={<TeamPage members={members}
          onRemove={toggleMember}
          onClear={clearTeam} />} />
        <Route path="*" element={<MissingPage title="Page not found" />} />

      </Routes>
      <Footer />
    </div>
  );

}

export default App
