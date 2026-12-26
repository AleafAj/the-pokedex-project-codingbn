/* import { Button } from "../components/ui/button.tsx"; */
import { useState } from 'react';
import LevelCounter from "./levelCounter.jsx";
import PokemonDetails from "./PokemonDetails.jsx";
import { Link } from "react-router";
import getTypeColor from "./TypeColor.jsx";

export default function PokemonCard({ pokemon, isSelected = false, onToggle, isCaptain = false }) {
    /* const name = "Bulbasaur"; */
    /* const starters = ["Bulbasaur", "Charmander", "Squirtle", "Pikachu", "Reshiram"]; */

    const [details, setDetails] = useState(false);
    function showDetails() {
        setDetails(previous => !previous);
    }

    /*     function handleSelectPokemon() {
            onToggle?.(pokemon?.id);
        } */

    function animatedSprite() {
        return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemon?.id}.gif`;
    }

    return (

        <article id={`pokemon-${pokemon.id}`} className={`flex flex-col mt-2 rounded-xl border border-slate-200 p-4 shadow-sm ${isSelected ? "bg-green-200" : "bg-white"}`}>
            <div>
                <div className="flex items-center gap-3">
                    <img
                        className="h-12 w-12 shrink-0 object-contain"
                        src={animatedSprite()}
                        alt={`Pokémon #${pokemon?.id} sprite`}
                    />
                    <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500">#{pokemon?.id}</p>
                        <h2 className="truncate text-lg font-bold text-slate-900">{pokemon?.name}</h2>
                    </div>
                    {isCaptain && (
                        <span className="ml-auto shrink-0 rounded-full bg-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                            Captain
                        </span>
                    )}
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                    {(pokemon?.types ?? [pokemon?.type]).filter(Boolean).map((t) => (
                        <span
                            key={t}
                            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${getTypeColor(t)}`}
                        >
                            {t}
                        </span>
                    ))}
                </div>
                <button
                    className="mt-4 w-full rounded-md bg-slate-200 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-300"
                    type="button"
                    aria-pressed={details}
                    onClick={showDetails}
                >
                    {details ? "Hide details" : "Show details"}
                </button>

                {details && (
                    <div className="flex flex-col text-slate-800">
                        <p className="w-[100%] mt-4 border-t border-stone-200 pt-3 text-end">
                            <Link
                                to={`/pokemon/${pokemon.id}`}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                            >
                                Open {pokemon.name} page <span aria-hidden="true">→</span>
                            </Link>
                        </p>
                        <PokemonDetails key={pokemon.id} id={pokemon.id} showSprite showStats={false} />

                        <p className="mt-2 text-slate-600">{pokemon?.description}</p>
                        <button
                            className={`mt-3 w-full rounded-md px-3 py-2 text-sm font-medium ${isSelected
                                ? "bg-red-100 text-red-900 hover:bg-red-200"
                                : "bg-emerald-600 text-white hover:bg-emerald-700"
                                }`}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => onToggle?.(pokemon.id)}
                        >
                            {isSelected ? "Remove from team" : "Add to team"}
                        </button>

                        <LevelCounter />
                    </div>
                )}
            </div>
        </article>
    );
}
