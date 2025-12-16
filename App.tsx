import React, { useState, useEffect, useMemo } from 'react';
import { CalculatorState, PeriodType, RateType } from './types';
import { calculateCompoundInterest } from './utils/calculations';
import { formatCurrency, formatNumber } from './utils/formatters';
import Chart from './components/Chart';
import ResultCard from './components/ResultCard';
import InfoSection from './components/InfoSection';
import { TrendingUp, Calendar, Percent } from 'lucide-react';

const App: React.FC = () => {
  const [inputs, setInputs] = useState<CalculatorState>({
    initialValue: 1000,
    monthlyValue: 200,
    interestRate: 10,
    rateType: 'annual',
    period: 10,
    periodType: 'years',
  });

  const [debouncedInputs, setDebouncedInputs] = useState(inputs);

  // Debounce input to avoid excessive chart re-renders while typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedInputs(inputs);
    }, 300);
    return () => clearTimeout(handler);
  }, [inputs]);

  const result = useMemo(() => calculateCompoundInterest(debouncedInputs), [debouncedInputs]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleMoneyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Strip non-numeric characters
    const numericValue = value.replace(/\D/g, '');
    // Convert to number (cents to decimal)
    const floatValue = numericValue ? parseFloat(numericValue) / 100 : 0;
    
    setInputs((prev) => ({
      ...prev,
      [name]: floatValue,
    }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center">
          <TrendingUp className="text-emerald-600 w-8 h-8 mr-3" />
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Calculadora de Juros Compostos</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded mr-2">SIMULADOR</span>
                Parâmetros
              </h2>
              
              <div className="space-y-5">
                {/* Initial Value */}
                <div>
                  <label htmlFor="initialValue" className="block text-sm font-medium text-gray-700 mb-1">Valor Inicial</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-gray-500 sm:text-sm">R$</span>
                    </div>
                    <input
                      type="text"
                      inputMode="numeric"
                      name="initialValue"
                      id="initialValue"
                      className="block w-full rounded-md border-gray-300 pl-10 py-3 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border bg-gray-50 transition-colors"
                      placeholder="0,00"
                      value={formatNumber(inputs.initialValue)}
                      onChange={handleMoneyChange}
                    />
                  </div>
                </div>

                {/* Monthly Value */}
                <div>
                  <label htmlFor="monthlyValue" className="block text-sm font-medium text-gray-700 mb-1">Valor Mensal</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-gray-500 sm:text-sm">R$</span>
                    </div>
                    <input
                      type="text"
                      inputMode="numeric"
                      name="monthlyValue"
                      id="monthlyValue"
                      className="block w-full rounded-md border-gray-300 pl-10 py-3 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border bg-gray-50 transition-colors"
                      placeholder="0,00"
                      value={formatNumber(inputs.monthlyValue)}
                      onChange={handleMoneyChange}
                    />
                  </div>
                </div>

                {/* Interest Rate */}
                <div>
                  <label htmlFor="interestRate" className="block text-sm font-medium text-gray-700 mb-1">Taxa de Juros</label>
                  <div className="flex rounded-md shadow-sm">
                    <div className="relative flex-grow focus-within:z-10">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Percent className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="number"
                        name="interestRate"
                        id="interestRate"
                        className="block w-full rounded-none rounded-l-md border-gray-300 pl-10 py-3 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border bg-gray-50 transition-colors"
                        placeholder="10"
                        value={inputs.interestRate}
                        onChange={handleInputChange}
                      />
                    </div>
                    <select
                      name="rateType"
                      value={inputs.rateType}
                      onChange={handleSelectChange}
                      className="relative -ml-px inline-flex items-center rounded-r-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="annual">Anual</option>
                      <option value="monthly">Mensal</option>
                    </select>
                  </div>
                </div>

                {/* Period */}
                <div>
                  <label htmlFor="period" className="block text-sm font-medium text-gray-700 mb-1">Período</label>
                  <div className="flex rounded-md shadow-sm">
                    <div className="relative flex-grow focus-within:z-10">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Calendar className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        type="number"
                        name="period"
                        id="period"
                        className="block w-full rounded-none rounded-l-md border-gray-300 pl-10 py-3 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm border bg-gray-50 transition-colors"
                        placeholder="10"
                        value={inputs.period}
                        onChange={handleInputChange}
                      />
                    </div>
                    <select
                      name="periodType"
                      value={inputs.periodType}
                      onChange={handleSelectChange}
                      className="relative -ml-px inline-flex items-center rounded-r-md border border-gray-300 bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="years">Anos</option>
                      <option value="months">Meses</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-md shadow transition duration-150 ease-in-out transform active:scale-95"
                    onClick={() => setDebouncedInputs({...inputs})} // Force recalc visual feedback
                  >
                    Calcular
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Results & Charts */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <ResultCard 
                label="Valor Total Final" 
                value={formatCurrency(result.totalAmount)} 
                type="highlight" 
              />
              <ResultCard 
                label="Total Investido" 
                value={formatCurrency(result.totalInvested)} 
                type="accent"
              />
              <ResultCard 
                label="Total em Juros" 
                value={formatCurrency(result.totalInterest)} 
              />
            </div>

            {/* Chart */}
            <Chart data={result.chartData} />

            {/* Summary Text */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r shadow-sm">
              <div className="flex">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-5 w-5 text-blue-500" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-800">
                    Ao final de <strong>{inputs.period} {inputs.periodType === 'years' ? 'anos' : 'meses'}</strong>, você terá acumulado <span className="font-bold">{formatCurrency(result.totalAmount)}</span>. 
                    Deste valor, <span className="font-bold">{formatCurrency(result.totalInterest)}</span> são provenientes apenas dos juros compostos trabalhando para você.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <InfoSection />

      </main>

      <footer className="bg-gray-800 text-gray-300 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">Calculadora de Juros Compostos</p>
          <p className="text-sm text-gray-500">Desenvolvido com React, TypeScript e Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;