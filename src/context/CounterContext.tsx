import { createContext, useContext, type ReactNode } from 'react';

export interface CounterContextValue {
  count: number;
  increment: () => void;
  decrement: () => void;
}

// `undefined` as the default lets useCounter() detect a missing provider.
const CounterContext = createContext<CounterContextValue | undefined>(undefined);

// Placeholder so the UI renders before you start. Delete it once your provider works.
const placeholder: CounterContextValue = { count: 0, increment: () => {}, decrement: () => {} };

export function CounterProvider({ children }: { children: ReactNode }) {
  // TODO 1: keep `count` in state, starting at 0.
  // TODO 2: write increment() and decrement(). decrement() must never take count below 0.
  //         Use the functional update form: setCount((c) => ...).
  // TODO 3: pass { count, increment, decrement } as the context value instead of `placeholder`.
  //         Bonus: wrap the functions in useCallback and the value in useMemo.
  return <CounterContext value={placeholder}>{children}</CounterContext>;
}

export function useCounter(): CounterContextValue {
  // TODO 4: read CounterContext with useContext. If it is undefined (no provider above),
  //         throw new Error('useCounter must be used within a <CounterProvider>. ...')
  //         with a sentence telling the developer how to fix it.
  return useContext(CounterContext) ?? placeholder;
}
