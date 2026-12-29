import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export interface CounterContextValue {
  count: number;
  increment: () => void;
  decrement: () => void;
}

// `undefined` as the default lets useCounter() detect a missing provider.
const CounterContext = createContext<CounterContextValue | undefined>(undefined);

export function CounterProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => setCount((c) => c + 1), []);
  const decrement = useCallback(() => setCount((c) => Math.max(0, c - 1)), []);

  // A stable object: consumers re-render only when `count` changes.
  const value = useMemo(() => ({ count, increment, decrement }), [count, increment, decrement]);

  return <CounterContext value={value}>{children}</CounterContext>;
}

export function useCounter(): CounterContextValue {
  const ctx = useContext(CounterContext);
  if (ctx === undefined) {
    throw new Error(
      'useCounter must be used within a <CounterProvider>. Wrap the component (or a parent) in <CounterProvider>.',
    );
  }
  return ctx;
}
