import { useEffect, useState } from 'react';
import Header from './components/Header';
import LoanInputs from './components/LoanInputs';
import EmiSummary from './components/EmiSummary';
import AmortizationSchedule from './components/AmortizationSchedule';
import { CURRENCIES } from './constants/calculator';
import { useLoanCalculator } from './hooks/useLoanCalculator';

export default function App() {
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

  useEffect(() => {
    try {
      window.localStorage.setItem('emi-calc-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }, [isDark]);

  const calculator = useLoanCalculator();
  const currencySymbol = CURRENCIES[calculator.currency].symbol;

  return (
    <div
      className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-200 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <Header
          isDark={isDark}
          setIsDark={setIsDark}
          currency={calculator.currency}
          setCurrency={calculator.setCurrency}
          onReset={calculator.handleReset}
        />

        <main
          className={`rounded-2xl border shadow-sm overflow-hidden transition-colors duration-200 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/80'
          }`}
        >
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x transition-colors duration-200 ${
              isDark ? 'divide-slate-800' : 'divide-slate-200/80'
            }`}
          >
            <LoanInputs
              isDark={isDark}
              currency={calculator.currency}
              currencySymbol={currencySymbol}
              amountInput={calculator.amountInput}
              setAmountInput={calculator.setAmountInput}
              rateInput={calculator.rateInput}
              setRateInput={calculator.setRateInput}
              tenureInput={calculator.tenureInput}
              setTenureInput={calculator.setTenureInput}
              tenureUnit={calculator.tenureUnit}
              handleUnitToggle={calculator.handleUnitToggle}
              validation={calculator.validation}
              sliderValues={calculator.sliderValues}
            />

            <EmiSummary
              isDark={isDark}
              validation={calculator.validation}
              calculation={calculator.calculation}
              currency={calculator.currency}
            />
          </div>

          <AmortizationSchedule
            isDark={isDark}
            isOpen={calculator.showSchedule}
            onToggle={() => calculator.setShowSchedule((prev) => !prev)}
            isValid={calculator.validation.isValid}
            schedule={calculator.calculation.schedule}
            currency={calculator.currency}
          />
        </main>
      </div>
    </div>
  );
}
