import { Link } from "react-router";
const secondaryButtonClass =
    "rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:opacity-40";


export default function TeamPage({ members, onRemove, onClear }) {


    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 pt-16">
            <div className="mx-auto max-w-6xl space-y-6 px-3 py-5 sm:px-6 sm:py-8">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                    <span aria-hidden="true">←</span> Back to roster
                </Link>
                <section
                    aria-label="Your team"
                    className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
                >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">Your team</h2>
                            <p role="status" className="text-sm text-stone-600">
                                Team count: {members.length}
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={onClear}
                            disabled={members.length === 0}
                            className={secondaryButtonClass}
                        >
                            Clear team
                        </button>
                    </div>

                    {members.length === 0 ? (
                        <p className="mt-3 text-sm text-stone-600">
                            Your team is empty. Add a Pokémon from the roster.
                        </p>
                    ) : (
                        <ul className="mt-4 grid grid-col-1 gap-2">
                            {members.map((pokemon) => (
                                <li
                                    key={pokemon.id}
                                    className="flex items-center gap-2 rounded-full border border-stone-200 bg-white py-1 pl-3 pr-1 text-sm"
                                >
                                    <img className="w-full max-w-[20px] h-auto" src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon.id}.gif`} alt={`Pokémon #${pokemon.id} sprite`} />
                                    <span className="font-semibold text-slate-900">{pokemon.name}</span>
                                    <button
                                        type="button"
                                        aria-label={`Remove ${pokemon.name} from team`}
                                        onClick={() => onRemove(pokemon.id)}
                                        className="rounded-full px-2.5 py-1 text-xs font-semibold text-stone-600 hover:bg-stone-100 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                                    >
                                        Remove
                                    </button>
                                    <Link
                                        to={`/pokemon/${pokemon.id}`}
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-red-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                                    >
                                        Open {pokemon.name} page <span aria-hidden="true">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </main>
    );
}