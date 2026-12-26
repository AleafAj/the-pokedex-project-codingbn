import { Link } from "react-router";
import TeamPage from "./TeamPage.jsx";

export default function Header() {
    const title = "Alif's Pokédex";

    function showTeamHelp() {
        alert("Select the Pokémon you want on your team.");
    }

    function showRosterHelp() {
        alert("The roster contains three starter Pokémon.");
    }


    return <header className="bg-emerald-300 grid justify-center fixed top-0 inset-x-0 z-50">
        <h1 className="text-2xl text-center">{title}</h1>
        <div className="flex flex-col-2 gap-5 text-center">
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700" type="button" onClick={showTeamHelp}>Team help</button>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700" type="button" onClick={showRosterHelp}>Roster help</button>
            <Link
                to={`/team`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
                Check Team <span aria-hidden="true">→</span>
            </Link>
        </div>
    </header>;

}
