import { useEffect, useState } from "react";

const CACHE_KEY_PREFIX = "pokedex-data-gen-"
const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";
const BATCH_SIZE = 20;

function capitalize(str) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function readCachedGen(genId) {
    try {
        const raw = localStorage.getItem(CACHE_KEY_PREFIX + genId);
        if (!raw) return null;

        const parsed = JSON.parse(raw);
        const isValid =
            Array.isArray(parsed) &&
            parsed.length > 0 &&
            parsed.every(
                (p) =>
                    p &&
                    typeof p.id === "number" &&
                    typeof p.name === "string" &&
                    typeof p.type === "string" &&
                    Array.isArray(p.types)
            );
        return isValid ? parsed : null;
    } catch {
        return null;
    }
}

export function readAllCachedPokemon() {
    const byId = new Map();
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key || !key.startsWith(CACHE_KEY_PREFIX)) continue;

            const parsed = JSON.parse(localStorage.getItem(key));
            if (!Array.isArray(parsed)) continue;

            for (const p of parsed) {
                if (p && typeof p.id === "number" && typeof p.name === "string") {
                    byId.set(p.id, p);
                }
            }
        }
    } catch {
        // Return whatever was read if browser storage is unavailable.
    }
    return byId;
}

export default function usePokemonData(genId, idStart, idEnd) {
    const [pokemonList, setPokemonList] = useState([]);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let ignore = false;
        setError("");

        const cached = readCachedGen(genId);
        if (cached) {
            setPokemonList(cached);
            setLoading(false);
            return;
        }

        setLoading(true);
        setPokemonList([]);

        async function loadGen() {
            try {
                const ids = [];
                for (let id = idStart; id <= idEnd; id++) {
                    ids.push(id);
                }
                const results = [];

                for (let i = 0; i < ids.length; i += BATCH_SIZE) {
                    const batch = ids.slice(i, i + BATCH_SIZE);

                    const batchData = await Promise.all(
                        batch.map(async (id) => {
                            const response = await fetch(`${ENDPOINT}/${id}/`);
                            if (!response.ok) {
                                throw new Error(`HTTP ${response.status}`);
                            }

                            const data = await response.json();
                            const types = data.types.map((t) => capitalize(t.type.name));

                            return {
                                id: data.id,
                                name: capitalize(data.name),
                                type: types[0] ?? "Unknown",
                                types,
                            };
                        })
                    );

                    if (ignore) return;
                    results.push(...batchData);
                }
                try {
                    localStorage.setItem(CACHE_KEY_PREFIX + genId, JSON.stringify(results));
                } catch {
                    // Ignore storage errors (e.g., quota exceeded or private mode).
                }

                if (!ignore) {
                    setPokemonList(results);
                    setLoading(false);
                }
            } catch (err) {
                console.error(err)
                if (!ignore) {
                    setError("Could not load Pokémon for this generation.");
                    setLoading(false);
                }
            }
        }

        loadGen();
        return () => { ignore = true; };
    }, [genId, idStart, idEnd, attempt]);

    function retry() {
        setError("");
        setAttempt((previous) => previous + 1);
    }

    return { pokemonList, loading, error, retry };
}