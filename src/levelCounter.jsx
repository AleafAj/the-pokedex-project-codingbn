import { useState } from "react";

export default function LevelCounter() {
    const [level, setLevel] = useState(1);
    function addOne() {
        setLevel(previousLevel => previousLevel + 1);
    }
    function minusOne() {
        if (level > 1) {
            setLevel(previousLevel => previousLevel - 1);
        }
    }
    function resetLevel() {
        setLevel(1);
    }
    return (
        <div className="text-slate-900">
            <p>Level: {level}</p>
            <div className="flex gap-4">
                <button className="bg-green-200 rounded-sm p-4 hover:bg-green-400" type="button" onClick={addOne}>+1</button>
                <button className="bg-red-200 rounded-sm p-4 hover:bg-red-400" type="button" onClick={minusOne}>-1</button>
                <button className="bg-slate-200 rounded-sm p-4 hover:bg-slate-300" type="button" onClick={resetLevel}>Reset</button>
            </div>
        </div>
    );
}