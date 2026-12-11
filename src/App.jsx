import React, { useState, useMemo, useEffect } from 'react';
import {
  Calculator,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Calendar,
  Percent,
  Wallet,
  Table as TableIcon,
  Sun,
  Moon,
} from 'lucide-react';

// Supported currencies with locale-aware formatting
const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', locale: 'en-IN', label: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', locale: 'en-US', label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', locale: 'en-IE', label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', locale: 'en-GB', label: 'GBP (£)' },
};

// Default calculator values
const DEFAULTS = {
  currency: 'INR',
  amount: '500000',
  rate: '8.5',
  tenure: '5',
  tenureUnit: 'years', // 'years' | 'months'
};

// Validation bounds
const LIMITS = {
  MIN_AMOUNT: 1,
  MAX_AMOUNT: 100000000, // 100M
  MIN_RATE: 0,
  MAX_RATE: 50,
  MIN_MONTHS: 1,
  MAX_MONTHS: 480, // 40 years
  MAX_YEARS: 40,
};

/**
 * Formats a numeric value into a localized currency string.
 */
function formatCurrency(value, currencyKey, fractionDigits = 0) {
  const config = CURRENCIES[currencyKey] || CURRENCIES.INR;
  if (!Number.isFinite(value)) return `${config.symbol}0`;
  try {
    return new Intl.NumberFormat(config.locale, {
      style: 'currency',
      currency: config.code,
      maximumFractionDigits: fractionDigits,
      minimumFractionDigits: fractionDigits,
    }).format(value);
  } catch {
    return `${config.symbol}${Math.round(value).toLocaleString()}`;
  }
}

/**
 * SVG Donut Chart displaying Principal vs. Interest breakdown.
 */
function BreakdownDonut({ principal, interest, isValid, isDark }) {
  const total = principal + interest;
  const principalPct = isValid && total > 0 ? (principal / total) * 100 : 0;
  const interestPct = isValid && total > 0 ? (interest / total) * 100 : 0;

  // SVG circle geometry
  const size = 180;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Stroke dash calculations (Principal starts at top, Interest fills the remainder)
  const principalDash = (principalPct / 100) * circumference;
  const interestDash = (interestPct / 100) * circumference;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={
            isValid
              ? `Payment breakdown: ${principalPct.toFixed(1)}% principal and ${interestPct.toFixed(1)}% interest`
              : 'Payment breakdown unavailable due to invalid inputs'
          }
          className="-rotate-90 transform"
        >
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={isDark ? '#334155' : '#e2e8f0'}
            strokeWidth={strokeWidth}
            className="transition-colors duration-200"
          />

          {isValid && total > 0 && (
            <>
              {/* Interest Segment (drawn first as full base or offset) */}
              {interestPct > 0 && (
                <circle
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${interestDash} ${circumference}`}
                  strokeDashoffset={-principalDash}
                  strokeLinecap="butt"
                  className="transition-all duration-300 ease-out"
                />
              )}

              {/* Principal Segment */}
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#4f46e5"
                strokeWidth={strokeWidth}
                strokeDasharray={`${principalDash} ${circumference}`}
                strokeDashoffset={0}
                strokeLinecap="butt"
                className="transition-all duration-300 ease-out"
              />
            </>
          )}
        </svg>

        {/* Center Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span
            className={`text-xs font-medium uppercase tracking-wider ${
              isDark ? 'text-slate-400' : 'text-slate-400'
            }`}
          >
            Principal
          </span>
          <span
            className={`text-xl font-bold transition-colors duration-200 ${
              isDark ? 'text-slate-100' : 'text-slate-800'
            }`}
          >
            {isValid ? `${principalPct.toFixed(1)}%` : '--'}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-row sm:flex-col gap-4 sm:gap-3 w-full sm:w-auto justify-center">
        <div className="flex items-center gap-3">
          <span className="w-3.5 h-3.5 rounded-full bg-indigo-500 shrink-0" />
          <div className="flex flex-col">
            <span
              className={`text-xs font-medium ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Principal Amount
            </span>
            <span
              className={`text-sm font-semibold transition-colors duration-200 ${
                isDark ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              {isValid ? `${principalPct.toFixed(1)}%` : '--'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-3.5 h-3.5 rounded-full bg-amber-500 shrink-0" />
          <div className="flex flex-col">
            <span
              className={`text-xs font-medium ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Total Interest
            </span>
            <span
              className={`text-sm font-semibold transition-colors duration-200 ${
                isDark ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              {isValid ? `${interestPct.toFixed(1)}%` : '--'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Main Loan EMI Calculator Component
 */
export default function App() {
  const [currency, setCurrency] = useState(DEFAULTS.currency);
  const [amountInput, setAmountInput] = useState(DEFAULTS.amount);
  const [rateInput, setRateInput] = useState(DEFAULTS.rate);
  const [tenureInput, setTenureInput] = useState(DEFAULTS.tenure);
  const [tenureUnit, setTenureUnit] = useState(DEFAULTS.tenureUnit);
  const [showSchedule, setShowSchedule] = useState(false);

  // Dark mode state: checks localStorage first, then falls back to system preference
  const [isDark, setIsDark] = useState(() => {
    try {
      const saved = window.localStorage.getItem('emi-calc-theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  // Persist theme preference whenever it changes
  useEffect(() => {
    try {
      window.localStorage.setItem('emi-calc-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  const currencySymbol = CURRENCIES[currency].symbol;

  // Toggle between Years and Months while preserving the entered duration.
  const handleUnitToggle = (newUnit) => {
    if (newUnit === tenureUnit) return;

    const numericTenure = Number(tenureInput);
    if (Number.isFinite(numericTenure) && numericTenure > 0) {
      if (newUnit === 'months') {
        const converted = Math.min(
          LIMITS.MAX_MONTHS,
          Math.max(LIMITS.MIN_MONTHS, Math.round(numericTenure * 12))
        );
        setTenureInput(String(converted));
      } else {
        const converted = Math.min(
          LIMITS.MAX_YEARS,
          Math.max(LIMITS.MIN_MONTHS / 12, numericTenure / 12)
        );
        // Keep enough precision to represent individual months in year mode.
        setTenureInput(String(Number(converted.toFixed(4))));
      }
    }

    setTenureUnit(newUnit);
  };

  // Reset all fields and collapse the schedule.
  const handleReset = () => {
    setCurrency(DEFAULTS.currency);
    setAmountInput(DEFAULTS.amount);
    setRateInput(DEFAULTS.rate);
    setTenureInput(DEFAULTS.tenure);
    setTenureUnit(DEFAULTS.tenureUnit);
    setShowSchedule(false);
  };

  // Real-time strict validation
  const validation = useMemo(() => {
    const errors = {
      amount: '',
      rate: '',
      tenure: '',
    };

    // Validate Loan Amount
    const trimmedAmount = String(amountInput).trim();
    const amountVal = Number(trimmedAmount);
    if (trimmedAmount === '' || Number.isNaN(amountVal)) {
      errors.amount = 'Please enter a valid loan amount.';
    } else if (amountVal <= 0) {
      errors.amount = 'Loan amount must be greater than 0.';
    } else if (amountVal > LIMITS.MAX_AMOUNT) {
      errors.amount = `Loan amount cannot exceed ${formatCurrency(LIMITS.MAX_AMOUNT, currency)}.`;
    }

    // Validate Interest Rate
    const trimmedRate = String(rateInput).trim();
    const rateVal = Number(trimmedRate);
    if (trimmedRate === '' || Number.isNaN(rateVal)) {
      errors.rate = 'Please enter a valid interest rate.';
    } else if (rateVal < LIMITS.MIN_RATE) {
      errors.rate = 'Interest rate cannot be negative.';
    } else if (rateVal > LIMITS.MAX_RATE) {
      errors.rate = `Interest rate cannot exceed ${LIMITS.MAX_RATE}%.`;
    }

    // Validate Tenure
    const trimmedTenure = String(tenureInput).trim();
    const tenureVal = Number(trimmedTenure);
    let totalMonths = 0;

    if (trimmedTenure === '' || Number.isNaN(tenureVal)) {
      errors.tenure = 'Please enter a valid loan tenure.';
    } else if (tenureVal <= 0) {
      errors.tenure = 'Tenure must be greater than 0.';
    } else {
      totalMonths = tenureUnit === 'years' ? Math.round(tenureVal * 12) : Math.round(tenureVal);
      if (tenureUnit === 'months' && !Number.isInteger(tenureVal)) {
        errors.tenure = 'Tenure in months must be a whole number.';
      } else if (totalMonths < LIMITS.MIN_MONTHS) {
        errors.tenure =
          tenureUnit === 'years'
            ? 'Minimum tenure is 1 month (approx. 0.09 years).'
            : 'Minimum tenure is 1 month.';
      } else if (totalMonths > LIMITS.MAX_MONTHS) {
        errors.tenure =
          tenureUnit === 'years'
            ? `Maximum tenure is ${LIMITS.MAX_YEARS} years.`
            : `Maximum tenure is ${LIMITS.MAX_MONTHS} months.`;
      }
    }

    const isValid = !errors.amount && !errors.rate && !errors.tenure;

    return {
      isValid,
      errors,
      values: {
        principal: amountVal,
        annualRate: rateVal,
        totalMonths,
      },
    };
  }, [amountInput, rateInput, tenureInput, tenureUnit, currency]);

  // Calculate EMI, totals, and yearly amortization schedule
  const calculation = useMemo(() => {
    if (!validation.isValid) {
      return {
        emi: 0,
        totalInterest: 0,
        totalPayment: 0,
        schedule: [],
      };
    }

    const { principal, annualRate, totalMonths } = validation.values;
    const monthlyRate = annualRate / 12 / 100;

    let emi = 0;
    if (monthlyRate === 0) {
      // Exact 0% interest edge case
      emi = principal / totalMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * totalMonths;
    const totalInterest = Math.max(0, totalPayment - principal);

    // Build yearly amortization schedule
    const schedule = [];
    let balance = principal;
    let yearPrincipal = 0;
    let yearInterest = 0;

    for (let month = 1; month <= totalMonths; month++) {
      const interestForMonth = monthlyRate === 0 ? 0 : balance * monthlyRate;
      let principalForMonth = emi - interestForMonth;

      // Guard against floating-point overshoot on the final payment
      if (month === totalMonths || principalForMonth > balance) {
        principalForMonth = balance;
      }

      balance = Math.max(0, balance - principalForMonth);
      yearPrincipal += principalForMonth;
      yearInterest += interestForMonth;

      const isYearEnd = month % 12 === 0 || month === totalMonths;
      if (isYearEnd) {
        const yearNumber = Math.ceil(month / 12);
        schedule.push({
          year: yearNumber,
          principalPaid: yearPrincipal,
          interestPaid: yearInterest,
          totalPaid: yearPrincipal + yearInterest,
          endingBalance: balance,
        });
        yearPrincipal = 0;
        yearInterest = 0;
      }
    }

    return {
      emi,
      totalInterest,
      totalPayment,
      schedule,
    };
  }, [validation]);

  // Safe clamped values for range sliders so sliders never break when typing
  const sliderAmount = Math.min(
    10000000, // 10M practical slider cap (numeric input still supports up to 100M)
    Math.max(10000, Number(amountInput) || 0)
  );
  const sliderRate = Math.min(LIMITS.MAX_RATE, Math.max(0, Number(rateInput) || 0));
  const sliderTenureMin = tenureUnit === 'years' ? LIMITS.MIN_MONTHS / 12 : LIMITS.MIN_MONTHS;
  const sliderTenureMax = tenureUnit === 'years' ? LIMITS.MAX_YEARS : LIMITS.MAX_MONTHS;
  const sliderTenure = Math.min(
    sliderTenureMax,
    Math.max(sliderTenureMin, Number(tenureInput) || sliderTenureMin)
  );

  return (
    <div
      className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-200 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h1
                className={`text-2xl font-bold tracking-tight transition-colors duration-200 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Loan EMI Calculator
              </h1>
              <p
                className={`text-sm transition-colors duration-200 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Estimate monthly payments, total interest, and yearly payoff schedule.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            {/* Dark Mode Toggle Button */}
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

            {/* Currency Selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="currency-select" className="sr-only">
                Select Currency
              </label>
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                aria-label="Currency"
                className={`h-10 rounded-lg border px-3 text-sm font-medium shadow-xs focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer transition-colors duration-200 ${
                  isDark
                    ? 'border-slate-700 bg-slate-900 text-slate-200'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset Button */}
            <button
              type="button"
              onClick={handleReset}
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

        {/* Main Card: Two-column desktop layout */}
        <main
          className={`rounded-2xl border shadow-sm overflow-hidden transition-colors duration-200 ${
            isDark
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200/80'
          }`}
        >
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x transition-colors duration-200 ${
              isDark ? 'divide-slate-800' : 'divide-slate-200/80'
            }`}
          >
            {/* Left Column: Inputs */}
            <section className="lg:col-span-6 p-6 sm:p-8 space-y-7" aria-label="Loan Inputs">
              {/* 1. Loan Amount */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="loan-amount-input"
                    className={`flex items-center gap-2 text-sm font-semibold ${
                      isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    <Wallet className="w-4 h-4 text-indigo-500" />
                    Loan Amount
                  </label>
                  <div className="relative w-44">
                    <span
                      className={`pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-sm font-semibold ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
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
                      className={`w-full rounded-lg border pl-8 pr-3 py-2 text-right text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 ${
                        validation.errors.amount
                          ? isDark
                            ? 'border-rose-500 bg-rose-950/40 text-rose-200 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-rose-500 bg-rose-50/50 text-rose-900 focus:border-rose-500 focus:ring-rose-500/20'
                          : isDark
                          ? 'border-slate-700 bg-slate-800/70 text-slate-100 focus:border-indigo-500 focus:bg-slate-800 focus:ring-indigo-500/20'
                          : 'border-slate-200 bg-slate-50/50 text-slate-900 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/20'
                      }`}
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
                  className={`emi-slider ${isDark ? 'dark-track' : ''}`}
                />
                <div
                  className={`flex justify-between text-xs font-medium ${
                    isDark ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  <span>{formatCurrency(10000, currency)}</span>
                  <span>{formatCurrency(10000000, currency)}</span>
                </div>

                {validation.errors.amount && (
                  <p
                    id="amount-error"
                    role="alert"
                    className={`flex items-center gap-1.5 text-xs font-medium ${
                      isDark ? 'text-rose-400' : 'text-rose-600'
                    }`}
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {validation.errors.amount}
                  </p>
                )}
              </div>

              {/* 2. Annual Interest Rate */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="interest-rate-input"
                    className={`flex items-center gap-2 text-sm font-semibold ${
                      isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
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
                      className={`w-full rounded-lg border pl-3 pr-8 py-2 text-right text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 ${
                        validation.errors.rate
                          ? isDark
                            ? 'border-rose-500 bg-rose-950/40 text-rose-200 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-rose-500 bg-rose-50/50 text-rose-900 focus:border-rose-500 focus:ring-rose-500/20'
                          : isDark
                          ? 'border-slate-700 bg-slate-800/70 text-slate-100 focus:border-indigo-500 focus:bg-slate-800 focus:ring-indigo-500/20'
                          : 'border-slate-200 bg-slate-50/50 text-slate-900 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/20'
                      }`}
                    />
                    <span
                      className={`pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-sm font-semibold ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      %
                    </span>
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
                  className={`emi-slider ${isDark ? 'dark-track' : ''}`}
                />
                <div
                  className={`flex justify-between text-xs font-medium ${
                    isDark ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  <span>0%</span>
                  <span>25%</span>
                  <span>{LIMITS.MAX_RATE}%</span>
                </div>

                {validation.errors.rate && (
                  <p
                    id="rate-error"
                    role="alert"
                    className={`flex items-center gap-1.5 text-xs font-medium ${
                      isDark ? 'text-rose-400' : 'text-rose-600'
                    }`}
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {validation.errors.rate}
                  </p>
                )}
              </div>

              {/* 3. Loan Tenure */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="loan-tenure-input"
                    className={`flex items-center gap-2 text-sm font-semibold ${
                      isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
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
                      className={`w-24 rounded-lg border px-3 py-2 text-right text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 ${
                        validation.errors.tenure
                          ? isDark
                            ? 'border-rose-500 bg-rose-950/40 text-rose-200 focus:border-rose-500 focus:ring-rose-500/20'
                            : 'border-rose-500 bg-rose-50/50 text-rose-900 focus:border-rose-500 focus:ring-rose-500/20'
                          : isDark
                          ? 'border-slate-700 bg-slate-800/70 text-slate-100 focus:border-indigo-500 focus:bg-slate-800 focus:ring-indigo-500/20'
                          : 'border-slate-200 bg-slate-50/50 text-slate-900 focus:border-indigo-500 focus:bg-white focus:ring-indigo-500/20'
                      }`}
                    />

                    {/* Years / Months Toggle */}
                    <div
                      className={`inline-flex rounded-lg border p-0.5 transition-colors duration-200 ${
                        isDark
                          ? 'border-slate-700 bg-slate-800'
                          : 'border-slate-200 bg-slate-100'
                      }`}
                      role="group"
                      aria-label="Tenure unit"
                    >
                      <button
                        type="button"
                        onClick={() => handleUnitToggle('years')}
                        aria-pressed={tenureUnit === 'years'}
                        className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                          tenureUnit === 'years'
                            ? isDark
                              ? 'bg-slate-700 text-indigo-300 shadow-xs'
                              : 'bg-white text-indigo-600 shadow-xs'
                            : isDark
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Yr
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUnitToggle('months')}
                        aria-pressed={tenureUnit === 'months'}
                        className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer ${
                          tenureUnit === 'months'
                            ? isDark
                              ? 'bg-slate-700 text-indigo-300 shadow-xs'
                              : 'bg-white text-indigo-600 shadow-xs'
                            : isDark
                            ? 'text-slate-400 hover:text-slate-200'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Mo
                      </button>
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
                  className={`emi-slider ${isDark ? 'dark-track' : ''}`}
                />
                <div
                  className={`flex justify-between text-xs font-medium ${
                    isDark ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  <span>{tenureUnit === 'years' ? '1 Mo' : '1 Mo'}</span>
                  <span>
                    {sliderTenureMax} {tenureUnit === 'years' ? 'Yrs' : 'Mos'}
                  </span>
                </div>

                {validation.errors.tenure && (
                  <p
                    id="tenure-error"
                    role="alert"
                    className={`flex items-center gap-1.5 text-xs font-medium ${
                      isDark ? 'text-rose-400' : 'text-rose-600'
                    }`}
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {validation.errors.tenure}
                  </p>
                )}
              </div>
            </section>

            {/* Right Column: Summary & Donut Chart */}
            <section
              className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 ${
                isDark ? 'bg-slate-900/60' : 'bg-slate-50/40'
              }`}
              aria-label="EMI Summary"
              aria-live="polite"
            >
              {!validation.isValid ? (
                <div
                  className={`flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl border border-dashed ${
                    isDark
                      ? 'border-rose-800 bg-rose-950/30'
                      : 'border-rose-300 bg-rose-50/50'
                  }`}
                >
                  <AlertCircle className="w-10 h-10 text-rose-500 mb-3" />
                  <h2
                    className={`text-base font-semibold ${
                      isDark ? 'text-rose-200' : 'text-rose-900'
                    }`}
                  >
                    Check Your Inputs
                  </h2>
                  <p
                    className={`text-sm mt-1 max-w-xs ${
                      isDark ? 'text-rose-300/80' : 'text-rose-700'
                    }`}
                  >
                    Please fix the highlighted validation errors on the left to calculate your
                    monthly EMI and repayment breakdown.
                  </p>
                </div>
              ) : (
                <>
                  {/* Prominent Monthly EMI Banner */}
                  <div className="rounded-xl bg-indigo-600 text-white p-5 sm:p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-indigo-100">
                        Monthly EMI
                      </span>
                      <span className="text-xs font-medium bg-indigo-500/60 px-2.5 py-0.5 rounded-full">
                        {validation.values.totalMonths}{' '}
                        {validation.values.totalMonths === 1 ? 'month' : 'months'}
                      </span>
                    </div>
                    <div className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
                      {formatCurrency(calculation.emi, currency, 2)}
                    </div>
                  </div>

                  {/* Secondary Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div
                      className={`rounded-xl border p-4 transition-colors duration-200 ${
                        isDark
                          ? 'bg-slate-800/60 border-slate-700/80'
                          : 'bg-white border-slate-200/80'
                      }`}
                    >
                      <span
                        className={`block text-xs font-medium ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Total Interest Payable
                      </span>
                      <span
                        className={`mt-1 block text-lg font-bold ${
                          isDark ? 'text-amber-400' : 'text-amber-600'
                        }`}
                      >
                        {formatCurrency(calculation.totalInterest, currency, 0)}
                      </span>
                    </div>

                    <div
                      className={`rounded-xl border p-4 transition-colors duration-200 ${
                        isDark
                          ? 'bg-slate-800/60 border-slate-700/80'
                          : 'bg-white border-slate-200/80'
                      }`}
                    >
                      <span
                        className={`block text-xs font-medium ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Total Payment
                      </span>
                      <span
                        className={`mt-1 block text-lg font-bold ${
                          isDark ? 'text-slate-100' : 'text-slate-900'
                        }`}
                      >
                        {formatCurrency(calculation.totalPayment, currency, 0)}
                      </span>
                    </div>
                  </div>

                  {/* Donut Chart */}
                  <div
                    className={`rounded-xl border p-4 transition-colors duration-200 ${
                      isDark
                        ? 'bg-slate-800/60 border-slate-700/80'
                        : 'bg-white border-slate-200/80'
                    }`}
                  >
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
          </div>

          {/* Collapsible Amortization Schedule */}
          <div
            className={`border-t transition-colors duration-200 ${
              isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200/80 bg-white'
            }`}
          >
            <button
              type="button"
              onClick={() => setShowSchedule((prev) => !prev)}
              disabled={!validation.isValid}
              aria-expanded={showSchedule && validation.isValid}
              aria-controls="amortization-panel"
              className={`w-full flex items-center justify-between px-6 sm:px-8 py-4 text-left transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer ${
                isDark ? 'hover:bg-slate-800/60' : 'hover:bg-slate-50/80'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <TableIcon className="w-4 h-4 text-indigo-500" />
                <span
                  className={`text-sm font-semibold ${
                    isDark ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  Amortization Schedule (Yearly Summary)
                </span>
              </div>
              {showSchedule && validation.isValid ? (
                <ChevronUp className="w-5 h-5 text-slate-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-400" />
              )}
            </button>

            {showSchedule && validation.isValid && (
              <div id="amortization-panel" className="px-6 sm:px-8 pb-6">
                <div
                  className={`overflow-x-auto rounded-xl border ${
                    isDark ? 'border-slate-800' : 'border-slate-200'
                  }`}
                >
                  <table
                    className={`min-w-full divide-y text-sm ${
                      isDark ? 'divide-slate-800' : 'divide-slate-200'
                    }`}
                  >
                    <thead
                      className={`text-xs font-semibold uppercase tracking-wider ${
                        isDark
                          ? 'bg-slate-800/80 text-slate-400'
                          : 'bg-slate-50 text-slate-500'
                      }`}
                    >
                      <tr>
                        <th scope="col" className="px-4 py-3 text-left">
                          Year
                        </th>
                        <th scope="col" className="px-4 py-3 text-right">
                          Principal Paid
                        </th>
                        <th scope="col" className="px-4 py-3 text-right">
                          Interest Paid
                        </th>
                        <th scope="col" className="px-4 py-3 text-right">
                          Total Payment
                        </th>
                        <th scope="col" className="px-4 py-3 text-right">
                          Remaining Balance
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      className={`divide-y ${
                        isDark
                          ? 'divide-slate-800/80 bg-slate-900'
                          : 'divide-slate-100 bg-white'
                      }`}
                    >
                      {calculation.schedule.map((row) => (
                        <tr
                          key={row.year}
                          className={`transition-colors ${
                            isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50/70'
                          }`}
                        >
                          <td
                            className={`px-4 py-3 font-semibold whitespace-nowrap ${
                              isDark ? 'text-slate-200' : 'text-slate-800'
                            }`}
                          >
                            Year {row.year}
                          </td>
                          <td
                            className={`px-4 py-3 text-right font-medium whitespace-nowrap ${
                              isDark ? 'text-indigo-400' : 'text-indigo-700'
                            }`}
                          >
                            {formatCurrency(row.principalPaid, currency, 0)}
                          </td>
                          <td
                            className={`px-4 py-3 text-right font-medium whitespace-nowrap ${
                              isDark ? 'text-amber-400' : 'text-amber-600'
                            }`}
                          >
                            {formatCurrency(row.interestPaid, currency, 0)}
                          </td>
                          <td
                            className={`px-4 py-3 text-right font-semibold whitespace-nowrap ${
                              isDark ? 'text-slate-100' : 'text-slate-800'
                            }`}
                          >
                            {formatCurrency(row.totalPaid, currency, 0)}
                          </td>
                          <td
                            className={`px-4 py-3 text-right whitespace-nowrap ${
                              isDark ? 'text-slate-400' : 'text-slate-600'
                            }`}
                          >
                            {formatCurrency(row.endingBalance, currency, 0)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}