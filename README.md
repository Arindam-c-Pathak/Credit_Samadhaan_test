# Loan EMI Calculator — component structure

This is a component-based refactor of the supplied single-file React EMI calculator.

## File structure

```text
src/
├── App.jsx
├── components/
│   ├── AmortizationSchedule.jsx
│   ├── BreakdownDonut.jsx
│   ├── EmiSummary.jsx
│   ├── Header.jsx
│   └── LoanInputs.jsx
├── constants/
│   └── calculator.js
├── hooks/
│   └── useLoanCalculator.js
└── utils/
    ├── formatCurrency.js
    └── loanCalculator.js
```

## What belongs where?

- `App.jsx`: assembles the page and owns the global light/dark theme.
- `Header.jsx`: title, theme toggle, currency selector, and reset button.
- `LoanInputs.jsx`: amount, annual rate, and tenure controls, including validation messages and sliders.
- `EmiSummary.jsx`: monthly EMI, total interest, total payment, and the chart container.
- `BreakdownDonut.jsx`: the principal-versus-interest SVG chart.
- `AmortizationSchedule.jsx`: expandable yearly repayment table.
- `useLoanCalculator.js`: calculator state, input conversion, reset, validation and calculation orchestration.
- `loanCalculator.js`: pure validation, EMI calculation, amortization schedule, and slider-bound calculations.
- `formatCurrency.js`: locale-aware currency formatting.
- `calculator.js`: supported currencies, defaults, and validation limits.

## Setup

The refactor expects React, Tailwind CSS, and `lucide-react` to already be installed.

Install the icon package if needed:

```bash
npm install lucide-react
```

Keep your existing Tailwind setup and your existing `.emi-slider` / `.dark-track` CSS. Those slider classes are referenced by `LoanInputs.jsx`.

## Import

Your entry point can import the app as usual:

```jsx
import App from './App';

export default App;
```

If your project uses `src/App.jsx` as its entry component, no additional wiring is required.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
