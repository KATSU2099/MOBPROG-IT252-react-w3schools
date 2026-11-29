import { useRef } from "react";

export default function UseRefDemo() {
  const inputRef = useRef(null);

  return (
    <section>
      <h2>React useRef Hook</h2>
      <input ref={inputRef} placeholder="Click the button to focus me" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
    </section>
  );
}
