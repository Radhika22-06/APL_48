import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import "./index.css";

const App = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        padding: "50px",
        textAlign: "center",
        minHeight: "100vh",
      }}
    >
      <h1>🎨 React Theme Customization Demo</h1>
      <p>Current Theme: <strong>{theme.toUpperCase()}</strong></p>
      <button
        style={{
          backgroundColor: "var(--btn-bg)",
          color: "var(--btn-text)",
          border: "none",
          padding: "10px 20px",
          cursor: "pointer",
          borderRadius: "8px",
          fontSize: "16px",
        }}
        onClick={toggleTheme}
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default App;
