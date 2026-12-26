import { useEffect, useState } from "react";
const NOTE_KEY = "pokedex-facts-"
import getTypeColor from "./TypeColor.jsx";
const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";

function readCachedFacts(id) {
    try {
        const raw = localStorage.getItem(NOTE_KEY + id);
        if (!raw) return null;

        const parsed = JSON.parse(raw);
        if (
            parsed &&
            typeof parsed.height === "number" &&
            typeof parsed.weight === "number" &&
            /* typeof parsed.primaryType === "string" && */
            (typeof parsed.homeSprite === "string" || parsed.homeSprite === null) &&
            Array.isArray(parsed.stats)
        ) {
            return parsed;
        }
        return null;
    } catch {
        return null;
    }
}

export default function PokemonDetails({ id, showSprite = false, showStats = false }) {
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);
    const STAT_LABELS = {
        p: "HP",
        attack: "Attack",
        defense: "Defense",
        "special-attack": "Sp. Atk",
        "special-defense": "Sp. Def",
        speed: "Speed",
    };

    useEffect(() => {
        let ignore = false;
        setError("");

        const pokemonFacts = readCachedFacts(id);
        if (pokemonFacts) {
            setData(pokemonFacts);
            return;
        }

        setData(null);

        async function loadDetails() {
            try {
                const response = await fetch(`${ENDPOINT}/${id}/`);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const result = await response.json();
                const facts = {
                    height: result.height,
                    weight: result.weight,
                    primaryType: result.types?.[0]?.type?.name ?? "Unknown",
                    homeSprite:
                        result.sprites?.other?.home?.front_default ??
                        result.sprites?.other?.["official-artwork"]?.front_default ??
                        result.sprites?.front_default ??
                        null,
                    stats: (result.stats ?? []).map((item) => ({
                        name: item.stat.name,
                        value: item.base_stat,
                    })),
                };

                try {
                    localStorage.setItem(NOTE_KEY + id, JSON.stringify(facts));
                } catch {
                    // Ignore storage errors (e.g., quota exceeded or private mode).
                }

                if (!ignore) setData(facts);
            } catch {
                if (!ignore) setError("Could not load Pokémon details.");
            }
        }

        loadDetails();
        return () => { ignore = true; };
    }, [id, attempt]);

    function retry() {
        setError("");
        setData(null);
        setAttempt((previous) => previous + 1);
    }

    if (error) {
        return (
            <div>
                <p role="alert">{error}</p>
                <button type="button" onClick={retry}>Try again</button>
            </div>
        );
    }

    if (!data) return <p role="status">Loading Pokémon details…</p>;

    const t = data?.primaryType;

    return (
        <dl className="mt-3 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-sm">
            <div>
                <dt className="text-xs font-medium text-slate-500">Height</dt>
                <dd className="font-semibold text-slate-900">{data.height / 10} m</dd>
            </div>
            <div>
                <dt className="text-xs font-medium text-slate-500">Weight</dt>
                <dd className="font-semibold text-slate-900">{data.weight / 10} kg</dd>
            </div>
            {/* <div className="col-span-2">
                <dt className="text-xs font-medium text-slate-500">Primary type</dt>
                <dd className="font-semibold capitalize text-slate-900">{data.primaryType}</dd>
            </div> */}
            <div className="col-span-2 flex flex-col items-center">
                <dt className="sr-only">Artwork</dt>
                <dd>
                    {showSprite && data.homeSprite ? (
                        <img
                            className="h-36 w-36 object-contain sm:h-44 sm:w-44"
                            src={data.homeSprite}
                            alt={`Pokémon #${id} artwork`}
                        />
                    ) : !showSprite ?
                        ""
                        : (<span className="text-slate-500">Unavailable</span>)}
                </dd>


            </div>

            {showStats && (
                <div className="col-span-2 space-y-1.5 pt-2 border-t border-slate-200">
                    <p className="text-xs font-medium text-slate-500">Base Stats</p>
                    <ul className="space-y-1.5">
                        {data.stats.map((stat) => {
                            const widthPercent = Math.min(100, Math.round((stat.value / 255) * 100));
                            return (
                                <li key={stat.name} className="grid grid-cols-[4.5rem_2.25rem_1fr] items-center gap-2 text-xs">
                                    <span className="font-medium text-slate-600">
                                        {STAT_LABELS[stat.name] ?? stat.name}
                                    </span>
                                    <span className="text-right font-semibold text-slate-900">
                                        {stat.value}
                                    </span>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                                        <div
                                            className={`h-full rounded-full ${getTypeColor(t)}`}
                                            style={{ width: `${widthPercent}%` }}
                                        />
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </dl>
    );
}