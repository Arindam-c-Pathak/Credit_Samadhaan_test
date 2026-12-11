import { AlertCircle, Calendar, Percent, Wallet } from 'lucide-react';
import { LIMITS } from '../constants/calculator';
import { formatCurrency } from '../utils/formatCurrency';

function FieldError({ id, message, isDark }) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className={`flex items-center gap-1.5 text-xs font-medium ${isDark ? 'text-rose-400' : 'text-rose-600'}`}
    >
      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
      {message}
    </p>
  );
}

function inputClass(isDark, hasError) {
  if (hasError) {
    return isDark
      ? 'border-rose-500 bg-rose-950/40 text-rose-200 focus:border-rose-500 focus:ring-rose-500/20'
      : 'border-rose-500 bg-rose-50/50 text-rose-900 focus:border-rose-500 focus:ring-rose-500/20';
  }

  return isDark
    ? 'border-slate-700 bg-slate-800/70 text-slate-100 focus:border-indigo-500 focus:bg-slate-800 focus:ring-indigo-500/20'
    : 'border-slate-200 bg-slate-50/50 text-slate-900 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/20';
}

export default function LoanInputs({
  isDark,
  currency,
  currencySymbol,
  amountInput,
  setAmountInput,
  rateInput,
  setRateInput,
  tenureInput,
  setTenureInput,
  tenureUnit,
  handleUnitToggle,
  validation,
  sliderValues,
}) {
  const {
    sliderAmount,
    sliderRate,
    sliderTenureMin,
    sliderTenureMax,
    sliderTenure,
  } = sliderValues;

  const labelClass = `flex items-center gap-2 text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`;
  const rangeClass = `emi-slider ${isDark ? 'dark-track' : ''}`;
  const helperClass = `flex justify-between text-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-600'}`;

  return (
    <section className="lg:col-span-6 p-6 sm:p-8 space-y-7" aria-label="Loan Inputs">
      {/* Loan Amount */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="loan-amount-input" className={labelClass}>
            <Wallet className="w-4 h-4 text-indigo-500" />
            Loan Amount
          </label>
          <div className="relative w-44">
            <span className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {currencySymbol}
            </span>
            <input
              id="loan-amount-input"
              type="number"
              inputMode="decimal"
              min={LIMITS.MIN_AMOUNT}
              max={LIMITS.MAX_AMOUNT}
              step="1000"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              aria-invalid={Boolean(validation.errors.amount)}
              aria-describedby={validation.errors.amount ? 'amount-error' : undefined}
              className={`w-full rounded-lg border pl-8 pr-3 py-2 text-right text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 ${inputClass(isDark, validation.errors.amount)}`}
            />
          </div>
        </div>

        <input
          type="range"
          min={10000}
          max={10000000}
          step={10000}
          value={sliderAmount}
          onChange={(e) => setAmountInput(e.target.value)}
          aria-label="Loan Amount Slider"
          className={rangeClass}
        />
        <div className={helperClass}>
          <span>{formatCurrency(10000, currency)}</span>
          <span>{formatCurrency(10000000, currency)}</span>
        </div>
        <FieldError id="amount-error" message={validation.errors.amount} isDark={isDark} />
      </div>

      {/* Annual Interest Rate */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor="interest-rate-input" className={labelClass}>
            <Percent className="w-4 h-4 text-indigo-500" />
            Annual Interest Rate
          </label>
          <div className="relative w-32">
            <input
              id="interest-rate-input"
              type="number"
              inputMode="decimal"
              min={LIMITS.MIN_RATE}
              max={LIMITS.MAX_RATE}
              step="0.1"
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              aria-invalid={Boolean(validation.errors.rate)}
              aria-describedby={validation.errors.rate ? 'rate-error' : undefined}
              className={`w-full rounded-lg border pl-3 pr-8 py-2 text-right text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 ${inputClass(isDark, validation.errors.rate)}`}
            />
            <span className={`pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-sm font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>%</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={LIMITS.MAX_RATE}
          step={0.1}
          value={sliderRate}
          onChange={(e) => setRateInput(e.target.value)}
          aria-label="Annual Interest Rate Slider"
          className={rangeClass}
        />
        <div className={helperClass}>
          <span>0%</span><span>25%</span><span>{LIMITS.MAX_RATE}%</span>
        </div>
        <FieldError id="rate-error" message={validation.errors.rate} isDark={isDark} />
      </div>

      {/* Loan Tenure */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="loan-tenure-input" className={labelClass}>
            <Calendar className="w-4 h-4 text-indigo-500" />
            Loan Tenure
          </label>

          <div className="flex items-center gap-2">
            <input
              id="loan-tenure-input"
              type="number"
              inputMode="decimal"
              min={sliderTenureMin}
              max={sliderTenureMax}
              step={tenureUnit === 'years' ? 1 / 12 : 1}
              value={tenureInput}
              onChange={(e) => setTenureInput(e.target.value)}
              aria-invalid={Boolean(validation.errors.tenure)}
              aria-describedby={validation.errors.tenure ? 'tenure-error' : undefined}
              className={`w-24 rounded-lg border px-3 py-2 text-right text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 ${inputClass(isDark, validation.errors.tenure)}`}
            />

            <div
              className={`inline-flex rounded-lg border p-0.5 transition-colors duration-200 ${isDark ? 'border-slate-700 bg-slate-800' : 'border-slate-200 bg-slate-100'}`}
              role="group"
              aria-label="Tenure unit"
            >
              {['years', 'months'].map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => handleUnitToggle(unit)}
                  aria-pressed={tenureUnit === unit}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                    tenureUnit === unit
                      ? isDark ? 'bg-slate-700 text-indigo-300 shadow-xs' : 'bg-white text-indigo-600 shadow-xs'
                      : isDark ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {unit === 'years' ? 'Yr' : 'Mo'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <input
          type="range"
          min={sliderTenureMin}
          max={sliderTenureMax}
          step={tenureUnit === 'years' ? 1 / 12 : 1}
          value={sliderTenure}
          onChange={(e) => setTenureInput(e.target.value)}
          aria-label="Loan Tenure Slider"
          className={rangeClass}
        />
        <div className={helperClass}>
          <span>1 Mo</span>
          <span>{sliderTenureMax} {tenureUnit === 'years' ? 'Yrs' : 'Mos'}</span>
        </div>
        <FieldError id="tenure-error" message={validation.errors.tenure} isDark={isDark} />
      </div>
    </section>
  );
}
