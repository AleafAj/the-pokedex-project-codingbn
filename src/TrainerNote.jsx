import { useState, useEffect, useRef } from 'react';
const NOTE_KEY = "pokedex-note"
const emptyDraft = { pokemonId: "", title: "", text: "" }
const fieldClass = "block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 aria-invalid:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
const buttonClass = "rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
const errorClass = "text-sm text-red-700"


function readNotes() {
    try {
        const saved = JSON.parse(localStorage.getItem(NOTE_KEY))
        if (!Array.isArray(saved)) return []

        const validNotes = saved.every(note =>
            note &&
            Number.isSafeInteger(note.id) && note.id > 0 &&
            Number.isSafeInteger(note.pokemonId) && note.pokemonId > 0 &&
            typeof note.title === "string" &&
            typeof note.text === "string"
        )
        const uniqueIds = validNotes && new Set(saved.map(note => note.id)).size === saved.length
        return uniqueIds ? saved : []
    } catch {
        return []
    }
}

export default function TrainerNote({ pokemon_array = [], allPokemon = [], selectedForNote = "", onSelectForNote, }) {
    const [draft, setDraft] = useState(emptyDraft)
    const [notes, setNotes] = useState(readNotes)
    const [errors, setErrors] = useState({})
    const [editingId, setEditingId] = useState(null)
    const [deletingId, setDeletingId] = useState(null)
    const [pokemonFilter, setPokemonFilter] = useState("")
    const nextNoteId = useRef(notes.reduce((highest, note) => Math.max(highest, note.id), 0) + 1)
    const pokemonField = useRef(null)
    const lookupList = allPokemon.length > 0 ? allPokemon : pokemon_array;
    /* const [savedNote, setSavedNote] = useState(() => localStorage.getItem(NOTE_KEY) ?? ""); */

    useEffect(() => {
        try {
            localStorage.setItem(NOTE_KEY, JSON.stringify(notes))
        } catch {
            // Keep the notebook usable when browser storage is unavailable.
        }
    }, [notes])

    const noteLength = draft.text.trim().length
    const visibleNotes = notes.filter(note =>
        pokemonFilter === "" || note.pokemonId === Number(pokemonFilter)
    )

    function getPokemonName(id) {
        return lookupList.find((p) => p.id === id)?.name ?? `Pokémon #${id}`;
    }

    // Keep the Pokémon selected when editing a note from another generation
    const draftIdNum = Number(draft.pokemonId);
    const isDraftOutsideCurrentGen =
        draft.pokemonId !== "" &&
        !pokemon_array.some((p) => p.id === draftIdNum);

    // Only show Pokémon that actually have notes in the filter dropdown
    const notedPokemonIds = [...new Set(notes.map((note) => note.pokemonId))].sort((a, b) => a - b);

    function resetForm() {
        setDraft(emptyDraft)
        setErrors({})
        setEditingId(null)
    }

    function handleSubmit(event) {
        event.preventDefault()

        const pokemonId = Number(draft.pokemonId)
        const title = draft.title.trim()
        const text = draft.text.trim()
        const nextErrors = {}

        if (draft.pokemonId === "") {
            nextErrors.pokemonId = "Choose a Pokémon."
        }

        if (title.length < 3 || title.length > 30) {
            nextErrors.title = "Enter a title between 3 and 30 characters."
        } else if (notes.some(note =>
            note.id !== editingId &&
            note.pokemonId === pokemonId &&
            note.title.trim().toLowerCase() === title.toLowerCase()
        )) {
            nextErrors.title = "This Pokémon already has a note with that title."
        }

        if (text.length < 5 || text.length > 80) {
            nextErrors.text = "Enter a note between 5 and 80 characters."
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors)
            return
        }

        if (editingId === null) {
            const newNote = { id: nextNoteId.current, pokemonId, title, text }
            nextNoteId.current += 1
            setNotes(currentNotes => [newNote, ...currentNotes])
        } else {
            const updatedNote = { id: editingId, pokemonId, title, text }
            setNotes(currentNotes => currentNotes.map(note =>
                note.id === editingId ? updatedNote : note
            ))
        }
        resetForm()
    }

    /* function handleSubmit(event) {
        event.preventDefault();
        const note = draft.trim();
        if (note.length < 5 || note.length > 80) {
            setError("Write between 5 and 80 characters.");
            return;
        }

        setSavedNote(note);
        setDraft("");
        setError("");

    } */

    function editNote(note) {
        setEditingId(note.id)
        setDraft({ pokemonId: String(note.pokemonId), title: note.title, text: note.text })
        setErrors({})
        pokemonField.current.focus()
    }

    function deleteNote(id) {
        setNotes(currentNotes => currentNotes.filter(note => note.id !== id))
        setDeletingId(null)
        if (editingId === id) {
            resetForm()
        }
    }


    return (<div className="space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <form noValidate onSubmit={handleSubmit} className="grid gap-4 text-slate-800">
                <label>Pokemon
                    {/* <select
                id="pokemon-select"
                className="border-2"
                value={selectedForNote}
                onChange={e => onSelectForNote?.(e.target.value)}
            > */}
                    <select
                        id="notebook-pokemon"
                        ref={pokemonField}
                        required
                        className={fieldClass}
                        value={draft.pokemonId}
                        onChange={event => setDraft({ ...draft, pokemonId: event.target.value })}
                        aria-invalid={Boolean(errors.pokemonId)}
                        aria-describedby={errors.pokemonId ? "notebook-pokemon-error" : undefined}
                    >
                        <option value="" disabled>Select a Pokémon</option>
                        {isDraftOutsideCurrentGen && (
                            <option value={draft.pokemonId}>
                                {getPokemonName(draftIdNum)} (other gen)
                            </option>
                        )}
                        {pokemon_array.map(pokemon => (
                            <option key={pokemon.id} value={String(pokemon.id)}>
                                {pokemon.name}
                            </option>
                        ))}
                    </select>
                    {errors.pokemonId && (
                        <p id="notebook-pokemon-error" role="alert" className="text-red-400">{errors.pokemonId}</p>
                    )}
                </label>
                {/* <fieldset>
            <legend>Pokémon</legend>
            {pokemon_array.map(p => {
                const sid = String(p.id);
                const checked = selectedIds.includes(sid);
                return (
                    <label key={p.id} className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onSelectionChange?.(
                                checked
                                    ? selectedIds.filter(x => x !== sid)
                                    : [...selectedIds, sid]
                            )}
                        />
                        {p.name}
                    </label>
                );
            })}
        </fieldset> */}
                <label htmlFor="notebook-title" className="grid gap-1 text-sm font-medium">
                    Title
                    <input
                        className={fieldClass}
                        id="notebook-title"
                        type="text"
                        required
                        value={draft.title}
                        onChange={event => setDraft({ ...draft, title: event.target.value })}
                        aria-invalid={Boolean(errors.title)}
                        aria-describedby={errors.title ? "notebook-title-error" : undefined}
                    />
                    {errors.title && (
                        <p id="notebook-title-error" role="alert" className={errorClass}>{errors.title}</p>
                    )}
                </label>
                <label htmlFor="notebook-text" className="grid gap-1 text-sm font-medium">Note
                    <input className={fieldClass} id="notebook-text" value={draft.text} rows={3} required
                        onChange={event => setDraft({ ...draft, text: event.target.value })}
                        aria-invalid={Boolean(errors.text)}
                        aria-describedby={errors.text ? "notebook-text-error notebook-count" : "notebook-count"} />
                    {errors.text && (
                        <p id="notebook-text-error" role="alert" className="text-red-400">{errors.text}</p>
                    )}
                </label>
                <p id="notebook-count" className="text-sm text-slate-600">{noteLength} / 80 characters</p>
                <div className="flex flex-wrap gap-2">
                    <button className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700" type="submit"
                    >{editingId === null ? "Add note" : "Save changes"}</button>
                    <button type="button" className={buttonClass} onClick={resetForm}>Cancel</button>
                </div>
            </form>
            {/* <p className="text-blue-400" role="status">Saved note: {savedNote || "None yet"}</p> */}
        </section>

        <div className="space-y-3">
            <h3 className="text-lg font-semibold text-slate-800">Saved notes</h3>
            <div className="flex flex-wrap items-end gap-3">
                <label htmlFor="notebook-filter" className="grid w-full gap-1 text-sm font-medium sm:w-56 text-slate-800">
                    Filter notes by Pokémon
                    <select
                        id="notebook-filter"
                        className={fieldClass}
                        value={pokemonFilter}
                        onChange={event => setPokemonFilter(event.target.value)}
                    >
                        <option value="">All Pokémon</option>
                        {pokemon_array.map(pokemon => (
                            <option key={pokemon.id} value={pokemon.id}>{pokemon.name}</option>
                        ))}
                    </select>
                </label>
                <p role="status" className="pb-2 text-sm text-slate-600">
                    Showing {visibleNotes.length} of {notes.length} notes
                </p>
            </div>

            {visibleNotes.length === 0 && (
                <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p>{pokemonFilter === "" ? "No notes yet. Add a note above." : "No notes for this Pokémon."}</p>
                    {pokemonFilter !== "" && (
                        <button type="button" className={buttonClass} onClick={() => setPokemonFilter("")}>
                            Show all notes
                        </button>
                    )}
                </div>
            )}

            {visibleNotes.map(note => {
                const pokemon = pokemon_array.find(pokemon => pokemon.id === note.pokemonId)

                return (
                    <article key={note.id} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
                        <div>
                            <p className="text-sm font-medium text-emerald-800">{pokemon?.name ?? `Pokémon #${note.pokemonId}`}</p>
                            <h4 className="wrap-anywhere font-semibold text-slate-800">{note.title}</h4>
                        </div>
                        <p className="wrap-anywhere whitespace-pre-wrap text-slate-700">{note.text}</p>
                        <div className="flex flex-wrap gap-2">
                            <button type="button" className={buttonClass} onClick={() => editNote(note)}>Edit</button>
                            {deletingId !== note.id && (
                                <button type="button" className={buttonClass} onClick={() => setDeletingId(note.id)}>Delete</button>
                            )}
                        </div>
                        {deletingId === note.id && (
                            <div className="space-y-2 rounded-md border border-red-200 bg-red-50 p-3">
                                <p className="text-sm font-medium text-red-900">Delete this note?</p>
                                <div className="flex flex-wrap gap-2">
                                    <button type="button" className={buttonClass} onClick={() => setDeletingId(null)}>
                                        Keep note
                                    </button>
                                    <button
                                        type="button"
                                        className={`${buttonClass} border-red-300 text-red-800`}
                                        onClick={() => deleteNote(note.id)}
                                    >
                                        Delete note
                                    </button>
                                </div>
                            </div>
                        )}
                    </article>
                )
            })}
        </div>
    </div>
    );
}