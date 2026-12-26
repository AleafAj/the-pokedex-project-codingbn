import { Link } from "react-router";

export default function Roster() {
    return (
        <main>
            <h1>Pokémon roster</h1>
            <ul>
                <li>Bulbasaur</li>
                <li>Charmander</li>
                <li>Squirtle</li>

            </ul>
            <Link to="/">Back to home</Link>
        </main>
    );
}