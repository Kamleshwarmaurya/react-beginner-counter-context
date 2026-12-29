# Share a counter with React Context

**Level:** Beginner · **Stack:** React 19 + TypeScript + Vite + Tailwind

Practise sharing state between sibling components with `createContext`, a Provider and a custom hook, with no props drilling.

> You are on the **solution** branch.

## Open in StackBlitz

- Starter: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-counter-context
- Solution: https://stackblitz.com/github/Kamleshwarmaurya/react-beginner-counter-context/tree/solution

## Run locally

```bash
npm install
npm run start   # dev server
npm test        # Vitest + React Testing Library
```

## Your task

`CounterDisplay` shows the count and `CounterButtons` changes it. They are siblings and take no props.
Make them share one count by finishing `CounterProvider` and the `useCounter()` hook in
`src/context/CounterContext.tsx`. Decision for this exercise: **the count never goes below 0**
(Decrement does nothing at 0 and the button is disabled).

## Requirements

- [ ] `CounterContext` is created with `createContext`, default value `undefined`.
- [ ] `CounterProvider` keeps `count` in state (starts at 0) and provides `{ count, increment, decrement }`.
- [ ] `decrement` never takes the count below 0.
- [ ] `useCounter()` reads the context with `useContext` and throws a helpful error when used outside `CounterProvider`.
- [ ] `CounterDisplay` and `CounterButtons` stay siblings and receive no props.
- [ ] Bonus: memoise the value with `useMemo` / `useCallback` so consumers don't re-render needlessly.

## Test cases

1. starts at 0
2. Increment updates the sibling display
3. Decrement updates the sibling display and never goes below 0
4. useCounter outside the provider throws a helpful error

## Hints

- `createContext<T | undefined>(undefined)` + a guard in the hook is the usual "safe context" pattern.
- React 19 lets you render `<CounterContext value={...}>` directly; older code uses `<CounterContext.Provider value={...}>`.
- Functional updates: `setCount((c) => Math.max(0, c - 1))`.
- `useMemo` / `useCallback` keep the context value stable between renders.
- Angular equivalent: an `@Injectable` `CounterService` holding a `signal`, provided in a parent component's `providers` and read with `inject()`.

## Files to work in

- `src/context/CounterContext.tsx` (your work)
- `src/components/CounterDisplay.tsx`, `src/components/CounterButtons.tsx` (read them, no changes needed)
- `src/App.test.tsx` (the tests)

← Back to the [React practice index](https://github.com/Kamleshwarmaurya/react-practice-index)
