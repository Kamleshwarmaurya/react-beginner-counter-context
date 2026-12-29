import { useCounter } from '../context/CounterContext';

/** Reads the shared count. It gets NO props: the value comes from context. */
export default function CounterDisplay() {
  const { count } = useCounter();

  return (
    <section className="rounded-xl bg-slate-50 p-6 text-center ring-1 ring-slate-200">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">CounterDisplay</h2>
      <p
        role="status"
        aria-label="Current count"
        className="mt-2 text-6xl font-bold tabular-nums text-slate-900"
      >
        {count}
      </p>
    </section>
  );
}
