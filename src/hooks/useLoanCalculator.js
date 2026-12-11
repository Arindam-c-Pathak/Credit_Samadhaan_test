import { useMemo, useState } from 'react';
import { DEFAULTS, LIMITS } from '../constants/calculator';
import { calculateLoan, getSliderValues, validateLoanInputs } from '../utils/loanCalculator';

export function useLoanCalculator() {
  const [currency, setCurrency] = useState(DEFAULTS.currency);
  const [amountInput, setAmountInput] = useState(DEFAULTS.amount);
  const [rateInput, setRateInput] = useState(DEFAULTS.rate);
  const [tenureInput, setTenureInput] = useState(DEFAULTS.tenure);
  const [tenureUnit, setTenureUnit] = useState(DEFAULTS.tenureUnit);
  const [showSchedule, setShowSchedule] = useState(false);

  const validation = useMemo(
    () =>
      validateLoanInputs({
        amountInput,
        rateInput,
        tenureInput,
        tenureUnit,
        currency,
      }),
    [amountInput, rateInput, tenureInput, tenureUnit, currency]
  );

  const calculation = useMemo(() => {
    if (!validation.isValid) {
      return { emi: 0, totalInterest: 0, totalPayment: 0, schedule: [] };
    }

    return calculateLoan(validation.values);
  }, [validation]);

  const sliderValues = getSliderValues({
    amountInput,
    rateInput,
    tenureInput,
    tenureUnit,
  });

  function handleUnitToggle(newUnit) {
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
        setTenureInput(String(Number(converted.toFixed(4))));
      }
    }

    setTenureUnit(newUnit);
  }

  function handleReset() {
    setCurrency(DEFAULTS.currency);
    setAmountInput(DEFAULTS.amount);
    setRateInput(DEFAULTS.rate);
    setTenureInput(DEFAULTS.tenure);
    setTenureUnit(DEFAULTS.tenureUnit);
    setShowSchedule(false);
  }

  return {
    currency,
    setCurrency,
    amountInput,
    setAmountInput,
    rateInput,
    setRateInput,
    tenureInput,
    setTenureInput,
    tenureUnit,
    handleUnitToggle,
    showSchedule,
    setShowSchedule,
    validation,
    calculation,
    sliderValues,
    handleReset,
  };
}
