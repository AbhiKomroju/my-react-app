import React from "react";
import "./App.css";
import NormalButtons from "./NormalButtons";
import OptimizedButtons from "./OptimizedButtons";

function App() {
  return (
    <div className="app">
      <NormalButtons />
      <OptimizedButtons />
    </div>
  );
}

export default App;
