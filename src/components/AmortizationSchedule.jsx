import { ChevronDown, ChevronUp, Table as TableIcon } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

export default function AmortizationSchedule({
  isDark,
  isOpen,
  onToggle,
  isValid,
  schedule,
  currency,
}) {
  return (
    <div className={`border-t transition-colors duration-200 ${isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200/80 bg-white'}`}>
      <button
        type="button"
        onClick={onToggle}
        disabled={!isValid}
        aria-expanded={isOpen && isValid}
        aria-controls="amortization-panel"
        className={`w-full flex items-center justify-between px-6 sm:px-8 py-4 text-left transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${isDark ? 'hover:bg-slate-800/60' : 'hover:bg-slate-50/80'}`}
      >
        <div className="flex items-center gap-2.5">
          <TableIcon className="w-4 h-4 text-indigo-500" />
          <span className={`text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            Amortization Schedule (Yearly Summary)
          </span>
        </div>
        {isOpen && isValid
          ? <ChevronUp className="w-5 h-5 text-slate-400" />
          : <ChevronDown className="w-5 h-5 text-slate-400" />}
      </button>

      {isOpen && isValid && (
        <div id="amortization-panel" className="px-6 sm:px-8 pb-6">
          <div className={`overflow-x-auto rounded-xl border ${isDark ? 'border-slate-800' : 'border-slate-200'}`}>
            <table className={`min-w-full divide-y text-sm ${isDark ? 'divide-slate-800' : 'divide-slate-200'}`}>
              <thead className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'bg-slate-800/80 text-slate-400' : 'bg-slate-50 text-slate-500'}`}>
                <tr>
                  <th scope="col" className="px-4 py-3 text-left">Year</th>
                  <th scope="col" className="px-4 py-3 text-right">Principal Paid</th>
                  <th scope="col" className="px-4 py-3 text-right">Interest Paid</th>
                  <th scope="col" className="px-4 py-3 text-right">Total Payment</th>
                  <th scope="col" className="px-4 py-3 text-right">Remaining Balance</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDark ? 'divide-slate-800/80 bg-slate-900' : 'divide-slate-100 bg-white'}`}>
                {schedule.map((row) => (
                  <tr
                    key={row.year}
                    className={`transition-colors ${isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50/70'}`}
                  >
                    <td className={`px-4 py-3 font-semibold whitespace-nowrap ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Year {row.year}</td>
                    <td className={`px-4 py-3 text-right font-medium whitespace-nowrap ${isDark ? 'text-indigo-400' : 'text-indigo-700'}`}>{formatCurrency(row.principalPaid, currency, 0)}</td>
                    <td className={`px-4 py-3 text-right font-medium whitespace-nowrap ${isDark ? 'text-amber-400' : 'text-amber-600'}`}>{formatCurrency(row.interestPaid, currency, 0)}</td>
                    <td className={`px-4 py-3 text-right font-semibold whitespace-nowrap ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{formatCurrency(row.totalPaid, currency, 0)}</td>
                    <td className={`px-4 py-3 text-right whitespace-nowrap ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{formatCurrency(row.endingBalance, currency, 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
