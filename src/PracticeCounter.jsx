import { useState } from "react";

export default function PracticeCounter() {
    const [count, setCount] = useState(0);
    function addOne() {
        setCount(previousCount => previousCount + 1);
    }
    function minusOne() {
        setCount(previousCount => previousCount - 1);
    }
    function resetCount() {
        setCount(0);
    }
    return (
        <div>
            <p>Practice count: {count}</p>
            <div className="flex gap-4">
                <button className="bg-green-200 rounded-sm p-4 hover:bg-green-400" type="button" onClick={addOne}>+1</button>
                <button className="bg-red-200 rounded-sm p-4 hover:bg-red-400" type="button" onClick={minusOne}>-1</button>
                <button className="bg-slate-200 rounded-sm p-4 hover:bg-slate-300" type="button" onClick={resetCount}>Reset</button>
            </div>
        </div>
    );
}
