function JsxAttributes() {
  const link = "https://react.dev";
  const boxStyle = { backgroundColor: "lightblue", padding: "10px" };

  return (
    <section>
      <h1 className="title">React JSX Attributes</h1>
      <a href={link} target="_blank" rel="noreferrer">Visit react.dev</a>
      <div style={boxStyle}>Styled with a JS object</div>
      <label htmlFor="name">Name: </label>
      <input id="name" type="text" placeholder="Type your name" />
    </section>
  );
}

export default JsxAttributes;