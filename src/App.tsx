import CounterButtons from './components/CounterButtons';
import CounterDisplay from './components/CounterDisplay';
import { CounterProvider } from './context/CounterContext';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
        <h1 className="text-2xl font-semibold text-slate-900">Share a counter with React Context</h1>
        <p className="mt-1 text-sm text-slate-600">
          CounterDisplay and CounterButtons are siblings. They share one count through
          CounterProvider, with no props passed between them.
        </p>

        {/* TODO: remove this note once CounterProvider and useCounter work. */}
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
          Starter: the buttons don't change the count yet. Implement <code>CounterProvider</code> and{' '}
          <code>useCounter</code> in <code>src/context/CounterContext.tsx</code>.
        </p>

        <CounterProvider>
          <div className="mt-6 grid gap-4">
            <CounterDisplay />
            <CounterButtons />
          </div>
        </CounterProvider>

        <p className="mt-6 text-xs text-slate-500">Rule: the count never goes below 0.</p>
      </div>
    </main>
  );
}
