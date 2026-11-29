import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

function ThemedBox() {
  const theme = useContext(ThemeContext);
  return (
    <div
      style={{
        padding: "1rem",
        background: theme === "light" ? "#eeeeee" : "#222222",
        color: theme === "light" ? "#222222" : "#eeeeee",
      }}
    >
      Current theme: {theme}
    </div>
  );
}

export default function UseContextDemo() {
  const [theme, setTheme] = useState("light");

  return (
    <section>
      <h2>React useContext Hook</h2>
      <ThemeContext.Provider value={theme}>
        <ThemedBox />
      </ThemeContext.Provider>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle theme
      </button>
    </section>
  );
}
