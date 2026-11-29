function JsxExpressions() {
  const car = { brand: "Usagi", model: "2077", color: "Beige" };
  const name = "react";

  return (
    <section>
      <h1>React JSX Expressions</h1>
      <p>React is {5 + 5} times better with JSX</p>
      <p>Hello, {name.toUpperCase()}!</p>
      <p>I would love to have a {car.color} {car.brand} {car.model}</p>
    </section>
  );
}

export default JsxExpressions;