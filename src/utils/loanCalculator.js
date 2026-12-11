import { CURRENCIES, LIMITS } from '../constants/calculator';
import { formatCurrency } from './formatCurrency';

export function validateLoanInputs({
  amountInput,
  rateInput,
  tenureInput,
  tenureUnit,
  currency,
}) {
  const errors = { amount: '', rate: '', tenure: '' };

  const trimmedAmount = String(amountInput).trim();
  const amountVal = Number(trimmedAmount);

  if (trimmedAmount === '' || Number.isNaN(amountVal)) {
    errors.amount = 'Please enter a valid loan amount.';
  } else if (amountVal <= 0) {
    errors.amount = 'Loan amount must be greater than 0.';
  } else if (amountVal > LIMITS.MAX_AMOUNT) {
    errors.amount = `Loan amount cannot exceed ${formatCurrency(
      LIMITS.MAX_AMOUNT,
      currency
    )}.`;
  }

  const trimmedRate = String(rateInput).trim();
  const rateVal = Number(trimmedRate);

  if (trimmedRate === '' || Number.isNaN(rateVal)) {
    errors.rate = 'Please enter a valid interest rate.';
  } else if (rateVal < LIMITS.MIN_RATE) {
    errors.rate = 'Interest rate cannot be negative.';
  } else if (rateVal > LIMITS.MAX_RATE) {
    errors.rate = `Interest rate cannot exceed ${LIMITS.MAX_RATE}%.`;
  }

  const trimmedTenure = String(tenureInput).trim();
  const tenureVal = Number(trimmedTenure);
  let totalMonths = 0;

  if (trimmedTenure === '' || Number.isNaN(tenureVal)) {
    errors.tenure = 'Please enter a valid loan tenure.';
  } else if (tenureVal <= 0) {
    errors.tenure = 'Tenure must be greater than 0.';
  } else {
    totalMonths =
      tenureUnit === 'years'
        ? Math.round(tenureVal * 12)
        : Math.round(tenureVal);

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
}

export function calculateLoan({ principal, annualRate, totalMonths }) {
  const monthlyRate = annualRate / 12 / 100;

  let emi = 0;

  if (monthlyRate === 0) {
    emi = principal / totalMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, totalMonths);
    emi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = emi * totalMonths;
  const totalInterest = Math.max(0, totalPayment - principal);

  const schedule = [];
  let balance = principal;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let month = 1; month <= totalMonths; month++) {
    const interestForMonth = monthlyRate === 0 ? 0 : balance * monthlyRate;
    let principalForMonth = emi - interestForMonth;

    if (month === totalMonths || principalForMonth > balance) {
      principalForMonth = balance;
    }

    balance = Math.max(0, balance - principalForMonth);
    yearPrincipal += principalForMonth;
    yearInterest += interestForMonth;

    const isYearEnd = month % 12 === 0 || month === totalMonths;

    if (isYearEnd) {
      schedule.push({
        year: Math.ceil(month / 12),
        principalPaid: yearPrincipal,
        interestPaid: yearInterest,
        totalPaid: yearPrincipal + yearInterest,
        endingBalance: balance,
      });

      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return { emi, totalInterest, totalPayment, schedule };
}

export function getSliderValues({ amountInput, rateInput, tenureInput, tenureUnit }) {
  const sliderAmount = Math.min(
    10000000,
    Math.max(10000, Number(amountInput) || 0)
  );

  const sliderRate = Math.min(
    LIMITS.MAX_RATE,
    Math.max(0, Number(rateInput) || 0)
  );

  const sliderTenureMin =
    tenureUnit === 'years' ? LIMITS.MIN_MONTHS / 12 : LIMITS.MIN_MONTHS;

  const sliderTenureMax =
    tenureUnit === 'years' ? LIMITS.MAX_YEARS : LIMITS.MAX_MONTHS;

  const sliderTenure = Math.min(
    sliderTenureMax,
    Math.max(
      sliderTenureMin,
      Number(tenureInput) || sliderTenureMin
    )
  );

  return {
    sliderAmount,
    sliderRate,
    sliderTenureMin,
    sliderTenureMax,
    sliderTenure,
  };
}
