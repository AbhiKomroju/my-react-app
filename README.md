# React Performance Demo: Context vs Custom Store

Performance comparison between React Context API and custom store with selector-based subscriptions.

## 🎯 Demo Overview

**🟡 Traditional Context (NormalButtons)**

- Problem: Every state change re-renders ALL 100 components
- Performance: O(n) - 100 re-renders per update

**🟢 Optimized Store (OptimizedButtons)**

- Solution: Components subscribe to specific state slices
- Performance: O(1) - only 2 re-renders per update

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 📊 Key Difference

```javascript
// Context: All components re-render
const { active, setActive } = useContext(NormalContext);

// Store: Only relevant components re-render
const value = useSelector(store, selector.isFocus, index);
```

## 🎨 Visual Demo

Click any button and watch:

- **Normal**: All 100 buttons flash (unnecessary re-renders)
- **Optimized**: Only 2 buttons flash (previous + current)

## 🏗️ Project Structure

```
src/
├── NormalButtons.jsx    # Context implementation
├── OptimizedButtons.jsx # Store implementation
└── storeClass.js        # Custom Store + useSelector
```

## 💡 Core Implementation

### Custom Store

```javascript
class Store {
  constructor(state) {
    this.state = state;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  update(state) {
    this.state = state;
    this.listeners.forEach((listener) => listener(this.state));
  }
}
```

### Selector Hook

```javascript
export function useSelector(store, selector, ...args) {
  const [value, setValue] = useState(() => selector(store.state, ...args));

  useEffect(() => {
    const unsubscribe = store.subscribe((state) =>
      setValue(selector(state, ...args))
    );
    return unsubscribe;
  }, []);

  return value;
}
```

## 📈 Performance Results

| Approach     | Re-renders | Complexity |
| ------------ | ---------- | ---------- |
| Context API  | 100        | O(n)       |
| Custom Store | 2          | O(1)       |

**Tech Stack:** React 19.1.1, Vite 7.1.6, Custom State Management
