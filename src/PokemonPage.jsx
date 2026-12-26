import { Link, useParams } from "react-router";
import PokemonDetails from "./PokemonDetails.jsx";
import getTypeColor from "./TypeColor.jsx";
import { artworkUrl } from "./pokemon.js";

export default function PokemonPage({ roster }) {
    const { id } = useParams();
    console.log(useParams())
    const pokemon = roster.find((item) => String(item.id) === id);

    if (!pokemon) {
        return <MissingPage title="Pokémon not found" />;
    }

    const t = pokemon.type;
    const prevPokemon = roster.find(p => p.id === pokemon.id - 1)
    const nextPokemon = roster.find(p => p.id === pokemon.id + 1)
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 pt-16">
            <div className="mx-auto max-w-6xl space-y-6 px-3 py-5 sm:px-6 sm:py-8">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                    <span aria-hidden="true">←</span> Back to roster
                </Link>

                <article className="mt-5 grid gap-6 rounded-2xl border border-stone-200 p-5 shadow-sm sm:p-8 md:grid-cols-[1fr_1.2fr] bg-white">
                    <div className={`flex items-center justify-center rounded-xl p-6 ${getTypeColor(t)}`}>
                        <img
                            src={artworkUrl(pokemon.id)}
                            alt=""
                            className="h-56 w-56 max-w-full object-contain sm:h-64 sm:w-64 bg-white rounded-xl"
                        />
                    </div>

                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-stone-600">
                                #{String(pokemon.id).padStart(3, "0")}
                            </span>

                            {(pokemon?.types ?? [pokemon?.type]).filter(Boolean).map((t) => (
                                <span
                                    key={t}
                                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${getTypeColor(t)}`}
                                >
                                    {t}
                                </span>
                            ))}

                        </div>

                        <div>
                            <h1 className="text-4xl font-black tracking-tight text-slate-900">
                                {pokemon.name}
                            </h1>
                            <p className="mt-1 text-stone-600">{pokemon.description}</p>
                        </div>

                        <PokemonDetails key={pokemon.id} id={pokemon.id} showStats showSprite={false} />
                    </div>
                </article>
                {(prevPokemon || nextPokemon) && (
                    <div className="mt-4 flex items-center justify-between gap-4 border-t border-stone-200 pt-3">
                        {prevPokemon && (
                            <p className="text-start">
                                <Link
                                    to={`/pokemon/${prevPokemon.id}`}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                                ><span aria-hidden="true">←</span>
                                    Open {prevPokemon.name} page
                                </Link>
                            </p>
                        )}
                        {nextPokemon && (
                            <p className="text-end ml-auto">
                                <Link
                                    to={`/pokemon/${nextPokemon.id}`}
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                                >
                                    Open {nextPokemon.name} page <span aria-hidden="true">→</span>
                                </Link>
                            </p>
                        )}
                    </div>
                )}

            </div>
        </main >
    );
}

export function MissingPage({ title }) {
    return (
        <main className="min-h-screen bg-slate-50 text-slate-900 pt-16">
            <div className="mx-auto max-w-6xl space-y-6 px-3 py-5 sm:px-6 sm:py-8">
                <section className="space-y-4 rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                        {title}
                    </h1>
                    <p className="text-stone-600">
                        Head back to the roster to keep browsing.
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-300 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                    >
                        <span aria-hidden="true">←</span> Back to roster
                    </Link>
                </section>
            </div>
        </main>
    );
}