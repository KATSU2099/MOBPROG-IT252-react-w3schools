function Card({ title, children }) {
  return (
    <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", margin: "1rem 0" }}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function PropsChildren() {
  return (
    <section>
      <h2>React Props Children</h2>

      <Card title="Card with text">
        <p>This paragraph is passed in as children.</p>
      </Card>

      <Card title="Card with a list">
        <ul>
          <li>Anything between the tags</li>
          <li>becomes props.children</li>
        </ul>
      </Card>
    </section>
  );
}

export default PropsChildren;