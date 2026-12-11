export default function BreakdownDonut({ principal, interest, isValid, isDark }) {
  const total = principal + interest;
  const principalPct = isValid && total > 0 ? (principal / total) * 100 : 0;
  const interestPct = isValid && total > 0 ? (interest / total) * 100 : 0;

  const size = 180;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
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

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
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

      <div className="flex flex-row sm:flex-col gap-4 sm:gap-3 w-full sm:w-auto justify-center">
        <div className="flex items-center gap-3">
          <span className="w-3.5 h-3.5 rounded-full bg-indigo-500 shrink-0" />
          <div className="flex flex-col">
            <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Principal Amount
            </span>
            <span className={`text-sm font-semibold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              {isValid ? `${principalPct.toFixed(1)}%` : '--'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-3.5 h-3.5 rounded-full bg-amber-500 shrink-0" />
          <div className="flex flex-col">
            <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Total Interest
            </span>
            <span className={`text-sm font-semibold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              {isValid ? `${interestPct.toFixed(1)}%` : '--'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
