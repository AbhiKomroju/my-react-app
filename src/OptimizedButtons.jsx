import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Store, { useSelector } from "./storeClass";

const OptimizedContext = createContext();

const selector = {
  isFocus: (state, index) => state.focus === index,
};

export default function OptimizedButtons() {
  const [store] = useState(() => new Store({ focus: 0 }));

  return (
    <div>
      <OptimizedContext.Provider value={store}>
        <div className="container">
          {Array.from({ length: 100 }, (_, index) => (
            <OptimizedButton key={`${index}-optimized`} index={index} />
          ))}
        </div>
        <div>
          <h4>🟢 Optimized Buttons (Custom Store + Selectors)</h4>
          <p>
            <strong>Implementation:</strong> Custom Store class + useSelector
            hook + granular subscriptions
          </p>
          <p>
            <strong>Architecture:</strong> Observer pattern with selector
            functions for fine-grained state slicing
          </p>
          <p>
            <strong>Optimization:</strong> Each component subscribes only to
            relevant state slices via selector predicates
          </p>
          <p>
            <strong>Selector pattern:</strong> `isFocus(state, index) =&gt;
            state.focus === index` - pure function for memoized comparisons
          </p>
          <p>
            <strong>Render efficiency:</strong> O(1) complexity - constant 2
            renders regardless of total component count
          </p>
          <p>
            <strong>Technical advantage:</strong> Bypasses React's Context
            limitations with manual subscription management + bailout
            optimizations
          </p>
        </div>
      </OptimizedContext.Provider>
    </div>
  );
}

function OptimizedButton({ index }) {
  const store = useContext(OptimizedContext);
  const buttonRef = useRef(null);

  const value = useSelector(store, selector.isFocus, index);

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
      onClick={() => store.update({ focus: index })}
      className={`button ${value ? "active" : ""}`}
    >
      {index + 1}
    </button>
  );
}
