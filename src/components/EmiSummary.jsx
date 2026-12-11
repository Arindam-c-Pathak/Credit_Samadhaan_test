import { AlertCircle } from 'lucide-react';
import BreakdownDonut from './BreakdownDonut';
import { formatCurrency } from '../utils/formatCurrency';

export default function EmiSummary({ isDark, validation, calculation, currency }) {
  return (
    <section
      className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 ${isDark ? 'bg-slate-900/60' : 'bg-slate-50/40'}`}
      aria-label="EMI Summary"
      aria-live="polite"
    >
      {!validation.isValid ? (
        <div className={`flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl border border-dashed ${isDark ? 'border-rose-800 bg-rose-950/30' : 'border-rose-300 bg-rose-50/50'}`}>
          <AlertCircle className="w-10 h-10 text-rose-500 mb-3" />
          <h2 className={`text-base font-semibold ${isDark ? 'text-rose-200' : 'text-rose-900'}`}>
            Check Your Inputs
          </h2>
          <p className={`text-sm mt-1 max-w-xs ${isDark ? 'text-rose-300/80' : 'text-rose-700'}`}>
            Please fix the highlighted validation errors on the left to calculate your monthly EMI and repayment breakdown.
          </p>
        </div>
      ) : (
        <>
          <div className="rounded-xl bg-indigo-600 text-white p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-100">Monthly EMI</span>
              <span className="text-xs font-medium bg-indigo-500/60 px-2.5 py-0.5 rounded-full">
                {validation.values.totalMonths} {validation.values.totalMonths === 1 ? 'month' : 'months'}
              </span>
            </div>
            <div className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              {formatCurrency(calculation.emi, currency, 2)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className={`rounded-xl border p-4 transition-colors duration-200 ${isDark ? 'bg-slate-800/60 border-slate-700/80' : 'bg-white border-slate-200/80'}`}>
              <span className={`block text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total Interest Payable</span>
              <span className={`mt-1 block text-lg font-bold ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>
                {formatCurrency(calculation.totalInterest, currency, 0)}
              </span>
            </div>
            <div className={`rounded-xl border p-4 transition-colors duration-200 ${isDark ? 'bg-slate-800/60 border-slate-700/80' : 'bg-white border-slate-200/80'}`}>
              <span className={`block text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Total Payment</span>
              <span className={`mt-1 block text-lg font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                {formatCurrency(calculation.totalPayment, currency, 0)}
              </span>
            </div>
          </div>

          <div className={`rounded-xl border p-4 transition-colors duration-200 ${isDark ? 'bg-slate-800/60 border-slate-700/80' : 'bg-white border-slate-200/80'}`}>
            <BreakdownDonut
              principal={validation.values.principal}
              interest={calculation.totalInterest}
              isValid={validation.isValid}
              isDark={isDark}
            />
          </div>
        </>
      )}
    </section>
  );
}
