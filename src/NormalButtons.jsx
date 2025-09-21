import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const NormalContext = createContext();

export default function NormalButtons() {
  const [active, setActive] = useState(0);
  const context = useMemo(() => ({ active, setActive }), [active]);

  return (
    <div>
      <NormalContext.Provider value={context}>
        <div className="container">
          {Array.from({ length: 100 }, (_, index) => (
            <NormalButton key={`${index}-normal`} index={index} />
          ))}
        </div>
        <div>
          <h4>🟡 Normal Buttons (Traditional React Context)</h4>
          <p>
            <strong>Implementation:</strong> Context.Provider + useState +
            useContext pattern
          </p>
          <p>
            <strong>Issue:</strong> Context value changes trigger re-renders in
            ALL consuming components, regardless of data dependency
          </p>
          <p>
            <strong>Technical problem:</strong> React.memo useless here -
            context subscription bypasses shallow comparison optimizations
          </p>
          <p>
            <strong>Render cycle:</strong> 1 state update → 100 component
            re-renders → 100 DOM reconciliations
          </p>
          <p>
            <strong>Optimization missed:</strong> No selective subscription
            mechanism, violates single responsibility principle for renders
          </p>
          <p>
            <strong>Performance:</strong> O(n) complexity where n = total
            components. Scales poorly with component count.
          </p>
        </div>
      </NormalContext.Provider>
    </div>
  );
}

function NormalButton({ index }) {
  const { active, setActive } = useContext(NormalContext);
  const buttonRef = useRef(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (button) {
      button.style.animation = "none";
      button.offsetHeight;
      button.style.animation = "borderHighlight 1s ease-in-out";
    }
  });

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => setActive(index)}
      className={`button ${active === index ? "active" : ""}`}
    >
      {index + 1}
    </button>
  );
}
