import { createElement } from "react";

function JsxIntro() {
  const withJsx = <h2>I love JSX!</h2>;
  const withoutJsx = createElement("h2", {}, "I do not use JSX!");

  return (
    <section>
      <h1>React JSX Intro</h1>
      {withJsx}
      {withoutJsx}
    </section>
  );
}

export default JsxIntro;