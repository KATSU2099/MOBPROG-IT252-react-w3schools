import { useState } from "react";

export default function UseStateDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  return (
    <section>
      <h2>React useState Hook</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <br />
      <input
        placeholder="Type your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name || "stranger"}!</p>
    </section>
  );
}
