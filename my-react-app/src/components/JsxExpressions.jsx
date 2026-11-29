function JsxExpressions() {
  const car = { brand: "Mercedes", model: "AMG-GT", color: "Silver" };
  const name = "react";

  return (
    <section>
      <h1>React JSX Expressions</h1>
      <p>React is {5 + 5} times better with JSX</p>
      <p>Hello, {name.toUpperCase()}!</p>
      <p>My car is a {car.color} {car.brand} {car.model}</p>
    </section>
  );
}

export default JsxExpressions;