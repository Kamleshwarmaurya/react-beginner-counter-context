import { useCounter } from '../context/CounterContext';

/** A sibling of CounterDisplay. It also gets NO props: the actions come from context. */
export default function CounterButtons() {
  const { count, increment, decrement } = useCounter();

  return (
    <section className="rounded-xl bg-slate-50 p-6 ring-1 ring-slate-200">
      <h2 className="text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
        CounterButtons
      </h2>
      <div className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          onClick={decrement}
          disabled={count === 0}
          className="rounded-lg bg-slate-200 px-5 py-2 font-medium text-slate-800 hover:bg-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Decrement
        </button>
        <button
          type="button"
          onClick={increment}
          className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
        >
          Increment
        </button>
      </div>
    </section>
  );
}
