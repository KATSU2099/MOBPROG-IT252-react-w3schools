import { useEffect, useState } from "react";

export default function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); // cleanup
  }, []);

  useEffect(() => {
    document.title = `Seconds: ${seconds}`;
  }, [seconds]);

  return (
    <section>
      <h2>React useEffect Hook</h2>
      <p>Timer running for {seconds} seconds (also shown in the tab title).</p>
    </section>
  );
}
