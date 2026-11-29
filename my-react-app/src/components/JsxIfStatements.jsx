function JsxIfStatements() {
  const x = 5;
  const isLoggedIn = true;

  // Option 1: if statement outside the JSX
  let message;
  if (x < 10) {
    message = <p>Hello (if statement)</p>;
  } else {
    message = <p>Goodbye (if statement)</p>;
  }

  return (
    <section>
      <h1>React JSX If Statements</h1>
      {message}
      {/* Option 2: ternary inside JSX */}
      <p>{x < 10 ? "Hello (ternary)" : "Goodbye (ternary)"}</p>
      {/* Option 3: && operator */}
      {isLoggedIn && <p>Welcome back! (&& operator)</p>}
    </section>
  );
}

export default JsxIfStatements;