import { memo, useCallback, useState } from "react";

const AddTodoButton = memo(function AddTodoButton({ onAdd }) {
  console.log("AddTodoButton rendered");
  return <button onClick={onAdd}>Add Todo</button>;
});

export default function UseCallbackDemo() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);

  const addTodo = useCallback(() => {
    setTodos((t) => [...t, `Todo ${t.length + 1}`]);
  }, []);

  return (
    <section>
      <h2>React useCallback Hook</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment count</button>
      <AddTodoButton onAdd={addTodo} />
      <ul>
        {todos.map((todo) => (
          <li key={todo}>{todo}</li>
        ))}
      </ul>
    </section>
  );
}
