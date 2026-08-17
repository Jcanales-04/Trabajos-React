import { useState, type ChangeEvent } from 'react';

export default function App() {
  const [bill, setBill] = useState<string>('');
  const [tipPercentage, setTipPercentage] = useState<number>(15);
  const [customTip, setCustomTip] = useState<string>('');

  const billAmount = parseFloat(bill) || 0;
  const activeTip = customTip !== '' ? parseFloat(customTip) || 0 : tipPercentage;
  const tipAmount = (billAmount * activeTip) / 100;
  const totalAmount = billAmount + tipAmount;

  const quickPercentages = [10, 15, 20];

  const handleCustomTipChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCustomTip(e.target.value);
  };

  const handlePercentageSelect = (percentage: number) => {
    setTipPercentage(percentage);
    setCustomTip('');
  };

  return (
    <div className="min-h-screen bg-[#20232A] text-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-[#282C34] rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 border border-slate-700/60">
        
        {/* Encabezado */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#61DAFB]/10 text-[#61DAFB] mb-1">
            <svg className="w-8 h-8" viewBox="-11.5 -10.23174 23 20.46348">
              <circle cx="0" cy="0" r="2.05" fill="#61DAFB"/>
              <g stroke="#61DAFB" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2"/>
                <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
              </g>
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#61DAFB]">
            Calculadora de Propinas
          </h1>
          <p className="text-xs text-slate-400">Herramienta rápida para meseros</p>
        </div>

        {/* Campo: Total de la Cuenta */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300">
            Monto de la Cuenta ($)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            className="w-full bg-[#20232A] border border-slate-700 rounded-xl px-4 py-3 text-xl font-semibold text-[#61DAFB] placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-[#61DAFB] transition"
          />
        </div>

        {/* Opciones de Porcentaje */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-300">
            Porcentaje de Propina
          </label>
          <div className="grid grid-cols-3 gap-2">
            {quickPercentages.map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => handlePercentageSelect(pct)}
                className={`py-2.5 rounded-xl text-sm transition-all cursor-pointer ${
                  tipPercentage === pct && customTip === ''
                    ? 'bg-[#61DAFB] text-[#20232A] shadow-lg shadow-[#61DAFB]/20 font-extrabold'
                    : 'bg-[#20232A] text-slate-200 hover:bg-slate-700 border border-slate-700 font-bold'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>

          <input
            type="number"
            min="0"
            placeholder="Otro % (ej. 18)"
            value={customTip}
            onChange={handleCustomTipChange}
            className="w-full mt-2 bg-[#20232A] border border-slate-700 rounded-xl px-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#61DAFB] transition"
          />
        </div>

        {/* Resultados */}
        <div className="bg-[#20232A] rounded-xl p-4 space-y-3 border border-slate-700/60">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-400">Propina ({activeTip}%):</span>
            <span className="font-semibold text-slate-200">
              ${tipAmount.toFixed(2)}
            </span>
          </div>
          <div className="h-px bg-slate-700/50" />
          <div className="flex justify-between items-center text-base">
            <span className="font-bold text-slate-100">Total a Pagar:</span>
            <span className="text-2xl font-extrabold text-[#61DAFB]">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}