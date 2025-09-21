import { useEffect, useState } from "react";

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

export function useSelector(store, selector, ...args) {
  const [value, setValue] = useState(() => selector(store.state, ...args));
  useEffect(() => {
    const unsubscribe = store.subscribe((value) =>
      setValue(selector(value, ...args))
    );
    return () => unsubscribe();
  }, []);
  return value;
}

export default Store;
