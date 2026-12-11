import { Calculator, Moon, RotateCcw, Sun } from 'lucide-react';
import { CURRENCIES } from '../constants/calculator';

export default function Header({ isDark, setIsDark, currency, setCurrency, onReset }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h1 className={`text-2xl font-bold tracking-tight transition-colors duration-200 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Loan EMI Calculator
          </h1>
          <p className={`text-sm transition-colors duration-200 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Estimate monthly payments, total interest, and yearly payoff schedule.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 self-start sm:self-auto">
        <button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border shadow-xs active:scale-[0.98] transition-colors duration-200 cursor-pointer ${
            isDark
              ? 'border-slate-700 bg-slate-900 text-amber-400 hover:bg-slate-800'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
          }`}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <div className="flex items-center gap-2">
          <label htmlFor="currency-select" className="sr-only">Select Currency</label>
          <select
            id="currency-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            aria-label="Currency"
            className={`h-10 rounded-lg border px-3 text-sm font-medium shadow-xs focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer transition-colors duration-200 ${
              isDark ? 'border-slate-700 bg-slate-900 text-slate-200' : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            {Object.values(CURRENCIES).map((item) => (
              <option key={item.code} value={item.code}>{item.label}</option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onReset}
          className={`inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border text-sm font-medium shadow-xs active:scale-[0.98] transition-colors duration-200 cursor-pointer ${
            isDark
              ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 hover:text-white'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900'
          }`}
          aria-label="Reset calculator to default values"
        >
          <RotateCcw className={`w-4 h-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`} />
          <span>Reset</span>
        </button>
      </div>
    </header>
  );
}
