import { useState } from "react";

const TEAM_KEY_PREFIX = "pokemon-team-";
const MAX_TEAM_SIZE = 6;

function generateTeamId(ids) {
    return [...ids]
        .sort((a, b) => a - b)
        .map((id) => String(id).padStart(4, "0"))
        .join("");
}

function readSavedTeams() {
    const teams = [];
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (!key || !key.startsWith(TEAM_KEY_PREFIX)) continue;

            const parsed = JSON.parse(localStorage.getItem(key));
            if (parsed && typeof parsed.teamId === "string" && Array.isArray(parsed.members)) {
                teams.push(parsed);
            }
        }
    } catch {
        // Return whatever valid teams were read if storage fails.
    }
    return teams;
}

export default function useTeam() {
    const [teamIds, setTeamIds] = useState([]);
    const [captainId, setCaptainId] = useState(null);
    const [editingTeamId, setEditingTeamId] = useState(null);
    const [teamStatus, setTeamStatus] = useState("");
    const [savedTeams, setSavedTeams] = useState(readSavedTeams);

    function toggleMember(id) {
        if (teamIds.includes(id)) {
            setTeamIds((current) => current.filter((memberId) => memberId !== id));
            if (captainId === id) setCaptainId(null);
            setTeamStatus("Member removed from team.");
            return;
        }

        if (teamIds.length >= MAX_TEAM_SIZE) {
            setTeamStatus(`Team is full (max ${MAX_TEAM_SIZE} Pokémon).`);
            return;
        }

        setTeamIds((current) => [...current, id]);
        setTeamStatus("New member added!");
    }

    function selectCaptain(id) {
        if (!teamIds.includes(id)) return;

        setCaptainId((current) => {
            const next = current === id ? null : id;
            setTeamStatus(next ? "Captain selected!" : "Captain removed.");
            return next;
        });
    }

    // Load a saved team into the active selection so all its Pokémon highlight
    function selectSavedTeam(team) {
        setTeamIds([...team.members]);
        setCaptainId(team.captainId ?? null);
        setEditingTeamId(team.teamId);
        setTeamStatus(`Editing team ${team.teamId}.`);
    }

    function cancelEdit() {
        setTeamIds([]);
        setCaptainId(null);
        setEditingTeamId(null);
        setTeamStatus("Cancelled editing.");
    }

    function clearTeam() {
        setTeamIds([]);
        setCaptainId(null);
        setTeamStatus("Team cleared.");
    }

    function saveTeam() {
        if (teamIds.length === 0) {
            setTeamStatus("Add at least one Pokémon before saving.");
            return;
        }

        const newTeamId = generateTeamId(teamIds);
        const newKey = TEAM_KEY_PREFIX + newTeamId;
        const updatedTeam = {
            teamId: newTeamId,
            members: [...teamIds].sort((a, b) => a - b),
            captainId,
        };

        try {
            if (editingTeamId === null) {
                // Creating a brand-new team
                if (localStorage.getItem(newKey) !== null) {
                    setTeamStatus(`Team ${newTeamId} is already saved!`);
                    return;
                }

                localStorage.setItem(newKey, JSON.stringify(updatedTeam));
                setSavedTeams((current) => [...current, updatedTeam]);
                setTeamStatus(`Team ${newTeamId} saved!`);
            } else {
                // Updating an existing saved team
                const idChanged = newTeamId !== editingTeamId;

                if (idChanged && localStorage.getItem(newKey) !== null) {
                    setTeamStatus(`Team ${newTeamId} already exists!`);
                    return;
                }

                localStorage.setItem(newKey, JSON.stringify(updatedTeam));
                if (idChanged) {
                    localStorage.removeItem(TEAM_KEY_PREFIX + editingTeamId);
                }

                setSavedTeams((current) =>
                    current.map((team) => (team.teamId === editingTeamId ? updatedTeam : team))
                );
                setEditingTeamId(null);
                setTeamIds([]);
                setCaptainId(null);
                setTeamStatus(`Team ${newTeamId} updated!`);
            }
        } catch {
            setTeamStatus("Could not save team to browser storage.");
        }
    }

    function deleteSavedTeam(teamId) {
        try {
            localStorage.removeItem(TEAM_KEY_PREFIX + teamId);
            setSavedTeams((current) => current.filter((team) => team.teamId !== teamId));
            if (editingTeamId === teamId) {
                setEditingTeamId(null);
                setTeamIds([]);
                setCaptainId(null);
            }
            setTeamStatus(`Deleted saved team ${teamId}.`);
        } catch {
            setTeamStatus("Could not delete saved team.");
        }
    }

    return {
        teamIds,
        captainId,
        editingTeamId,
        teamStatus,
        savedTeams,
        toggleMember,
        selectCaptain,
        selectSavedTeam,
        cancelEdit,
        clearTeam,
        saveTeam,
        deleteSavedTeam,
    };
}