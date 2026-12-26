import pokeballIcon from "./assets/pokeball.png";

const MAX_TEAM_SIZE = 6;

function getPokemonIcon(id) {
    // Works for all Pokémon including Gen 9 (#1025 Pecharunt).
    // Swap to .../pokemon/other/home/${id}.png if you prefer HOME artwork.
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

function renderTeamIcons(memberIds, captainId = null, maxSize = MAX_TEAM_SIZE) {
    // Always creates 3 slots: e.g. [1, 25, null] or [null, null, null]
    const slots = Array.from({ length: maxSize }, (_, index) => memberIds[index] ?? null);

    return (
        <div className="flex items-center gap-2 my-2">
            {slots.map((id, index) => {
                if (!id) {
                    return (
                        <div
                            key={`empty-${index}`}
                            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-slate-100 p-2"
                        >
                            <img
                                src={pokeballIcon}
                                alt="Empty team slot"
                                className="h-7 w-7 opacity-40"
                            />
                        </div>
                    );
                }

                const isCaptain = id === captainId;
                return (
                    <div
                        key={id}
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white p-1 ${isCaptain ? "border-amber-400" : "border-emerald-500"
                            }`}
                    >
                        <img
                            src={getPokemonIcon(id)}
                            alt={`Pokémon #${id}`}
                            className="h-10 w-10 object-contain"
                        />
                    </div>
                );
            })}
        </div>
    );
}

export default function TeamSummary({
    members,
    captainId,
    editingTeamId,
    status,
    savedTeams = [],
    pokemonList = [],
    onRemove,
    onSelectCaptain,
    onSelectSaved,
    onCancelEdit,
    onClear,
    onSave,
    onDeleteSaved, }) {

    function getPokemonName(id) {
        return pokemonList.find((p) => p.id === id)?.name ?? `#${id}`;
    }

    return (
        <section className="team-summary space-y-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="Your team">
            <div>
                <h2 className="text-lg font-bold">
                    {editingTeamId ? `Editing team ${editingTeamId}` : "Your team"}
                </h2>
                <p role="status">Team count: {members.length}</p>
                {status && <p role="status" className="text-sm font-medium text-emerald-700">{status}</p>}
                {members.length === 0 && <p>Your team is empty.</p>}
                {renderTeamIcons(members.map((p) => p.id), captainId)}

                <ul className="space-y-2 my-2">
                    {members.map((pokemon) => {
                        const isCaptain = pokemon.id === captainId;
                        return (
                            <li
                                key={pokemon.id}
                                className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <span className="font-medium text-slate-900">
                                    {pokemon.name} {isCaptain && <strong className="text-amber-700">(Captain)</strong>}
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
                                        aria-pressed={isCaptain}
                                        onClick={() => onSelectCaptain(pokemon.id)}
                                    >
                                        {isCaptain ? "Unset captain" : "Select as captain"}
                                    </button>
                                    <button
                                        type="button"
                                        className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
                                        onClick={() => onRemove(pokemon.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                    <button
                        type="button"
                        className="rounded bg-emerald-600 px-3 py-1 text-white disabled:opacity-50"
                        onClick={onSave}
                        disabled={members.length === 0}
                    >
                        {editingTeamId ? "Save changes" : "Save team"}
                    </button>
                    <button
                        type="button"
                        className="rounded border px-3 py-1 disabled:opacity-50"
                        onClick={onClear}
                        disabled={members.length === 0}
                    >
                        Clear team
                    </button>
                    {editingTeamId && (
                        <button
                            type="button"
                            className="rounded border px-3 py-1"
                            onClick={onCancelEdit}
                        >
                            Cancel edit
                        </button>
                    )}
                </div>
            </div>

            {savedTeams.length > 0 && (
                <div>
                    <h3 className="font-semibold">Saved teams</h3>
                    <ul className="space-y-2 mt-1">
                        {savedTeams.map((team) => {
                            const isEditing = team.teamId === editingTeamId;
                            return (
                                <li
                                    key={team.teamId}
                                    className={`flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between ${isEditing ? "border-emerald-600 bg-emerald-50" : "border-slate-200 bg-white"
                                        }`}
                                >
                                    <div className="min-w-0">
                                        <p className="break-all font-mono text-xs text-slate-500">ID: {team.teamId}</p>
                                        <p className="text-sm font-medium text-slate-900">
                                            {team.members
                                                .map((id) =>
                                                    id === team.captainId
                                                        ? `${getPokemonName(id)} (Captain)`
                                                        : getPokemonName(id)
                                                )
                                                .join(", ")}
                                        </p>
                                    </div>
                                    <div className="flex shrink-0 flex-wrap gap-2">
                                        <button
                                            type="button"
                                            className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
                                            onClick={() => onSelectSaved(team)}
                                        >
                                            {isEditing ? "Editing" : "Select"}
                                        </button>
                                        <button
                                            type="button"
                                            className="rounded-md border border-red-200 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50"
                                            onClick={() => onDeleteSaved(team.teamId)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </section>
    );
}