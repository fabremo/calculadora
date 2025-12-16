import { CalculatorState, CalculationResult, ChartDataPoint } from '../types';

export const calculateCompoundInterest = (state: CalculatorState): CalculationResult => {
  const { initialValue, monthlyValue, interestRate, rateType, period, periodType } = state;

  const totalMonths = periodType === 'years' ? period * 12 : period;
  
  // Calculate monthly rate
  // If annual, convert to monthly using effective rate formula: (1 + r)^(1/12) - 1
  // This matches standard compound interest calculations where the annual rate represents the effective annual yield
  let monthlyRate = interestRate / 100;
  if (rateType === 'annual') {
    monthlyRate = Math.pow(1 + monthlyRate, 1 / 12) - 1;
  }

  let currentTotal = initialValue;
  let totalInvested = initialValue;
  const chartData: ChartDataPoint[] = [];

  // Initial data point
  chartData.push({
    month: 0,
    label: 'Início',
    invested: initialValue,
    interest: 0,
    total: initialValue
  });

  for (let i = 1; i <= totalMonths; i++) {
    const interestEarned = currentTotal * monthlyRate;
    currentTotal += interestEarned + monthlyValue;
    totalInvested += monthlyValue;

    // We don't want to chart every single month if the period is very long (e.g. 30 years)
    // Optimization: showing every month is fine for recharts up to a few hundred points.
    // 30 years = 360 points, which is acceptable.
    
    // Determine label format based on period length
    const label = periodType === 'years' 
      ? (i % 12 === 0 ? `Ano ${i/12}` : '') 
      : `Mês ${i}`;

    chartData.push({
      month: i,
      label: label, // We will filter empty labels in the chart component XAxis ticks if needed
      invested: Number(totalInvested.toFixed(2)),
      interest: Number((currentTotal - totalInvested).toFixed(2)),
      total: Number(currentTotal.toFixed(2))
    });
  }

  return {
    totalInvested,
    totalInterest: currentTotal - totalInvested,
    totalAmount: currentTotal,
    chartData
  };
};