import { useMemo, useState } from "react";

// A deliberately SLOW function, to feel the difference
function slowTotal(amounts) {
  console.log("Calculating the total... (slow)");
  for (let i = 0; i < 300000000; i++) {
    // do nothing, just waste time
  }
  return amounts.reduce((sum, amount) => sum + amount, 0);
}

function UseMemoDemo() {
  "use no memo";
  const [amounts, setAmounts] = useState([15000, 220, 1790, 500, 640]);
  const [note, setNote] = useState("");

  const total = useMemo(slowTotal(amounts), [amounts]);

  return (
    <div className="card">
      <h3>useMemo demo</h3>
      <p>Total: ₹{total}</p>
      <button
        className="btn btn-primary"
        onClick={() => setAmounts([...amounts, 100])}
      >
        Add ₹100
      </button>
      <input
        className="input"
        placeholder="Type a note here..."
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />
    </div>
  );
}

export default UseMemoDemo;
