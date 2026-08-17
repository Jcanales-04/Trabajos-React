import React, { useState } from 'react';

export const EventCounter: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const increment = (): void => setCount((prev) => prev + 1);
  const decrement = (): void => setCount((prev) => prev - 1);
  const reset = (): void => setCount(0);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-4 font-sans text-zinc-100">
      <div className="w-full max-w-sm rounded-3xl border border-yellow-400/20 bg-zinc-900 p-6 shadow-2xl shadow-yellow-500/10">
        
        <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">
              Observación de Datos
            </span>
          </div>
          <span className="text-xs font-medium text-zinc-500">Jose C | Contador</span>
        </div>

        <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-zinc-800/80 bg-zinc-950 py-8 shadow-inner">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
            Total Concursado
          </span>
          <span className="mt-1 text-7xl font-black tracking-tight text-yellow-400 drop-shadow-[0_0_16px_rgba(250,204,21,0.35)] transition-all">
            {count}
          </span>
        </div>


        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={decrement}
            aria-label="Disminuir contador"
            className="flex items-center justify-center gap-2 rounded-2xl bg-zinc-800 py-4 text-sm font-bold text-zinc-200 transition-all hover:bg-zinc-700 active:scale-95"
          >
            <svg className="h-5 w-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
            </svg>
            Restar
          </button>

          <button
            onClick={increment}
            aria-label="Aumentar contador"
            className="flex items-center justify-center gap-2 rounded-2xl bg-yellow-400 py-4 text-sm font-bold text-zinc-950 shadow-lg shadow-yellow-400/20 transition-all hover:bg-yellow-300 active:scale-95"
          >
            <svg className="h-5 w-5 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Sumar
          </button>
        </div>

        <button
          onClick={reset}
          aria-label="Reiniciar contador a cero"
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 py-3 text-xs font-bold text-red-400 transition-all hover:bg-red-500/20 active:scale-95"
        >
          <svg className="h-4 w-4 stroke-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reiniciar Conteo
        </button>

      </div>
    </div>
  );
};

export default EventCounter;