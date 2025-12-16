export type PeriodType = 'years' | 'months';
export type RateType = 'annual' | 'monthly';

export interface CalculatorState {
  initialValue: number;
  monthlyValue: number;
  interestRate: number;
  rateType: RateType;
  period: number;
  periodType: PeriodType;
}

export interface CalculationResult {
  totalInvested: number;
  totalInterest: number;
  totalAmount: number;
  chartData: ChartDataPoint[];
}

export interface ChartDataPoint {
  month: number;
  label: string;
  invested: number;
  interest: number;
  total: number;
}
