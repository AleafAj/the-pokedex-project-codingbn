export default function filterRoster(roster, query, type, sort) {
    const text = query.trim().toLowerCase();
    function sortPoke() {
        if (sort === "Pokédex number") {
            return roster.sort((a, b) => a.id - b.id)
        }
        else {
            return roster.sort((a, b) => a.name.localeCompare(b.name))
        }
    }


    return sortPoke().filter(pokemon => {
        const nameMatches = pokemon.name.toLowerCase().includes(text);
        const typeMatches = type === "All" || pokemon.type === type;
        return nameMatches && typeMatches;
    });
}
