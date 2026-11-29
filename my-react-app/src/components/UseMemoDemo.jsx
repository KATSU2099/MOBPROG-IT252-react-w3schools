import { useMemo, useState } from "react";

function slowSum(n) {
  let total = 0;
  for (let i = 0; i < n; i++) total += i;
  return total;
}

export default function UseMemoDemo() {
  const [number, setNumber] = useState(1000000);
  const [count, setCount] = useState(0);

  const result = useMemo(() => slowSum(number), [number]);

  return (
    <section>
      <h2>React useMemo Hook</h2>
      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <p>Sum of 0 to {number - 1}: {result}</p>
      <button onClick={() => setCount(count + 1)}>Unrelated count: {count}</button>
    </section>
  );
}
