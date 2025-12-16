import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { ChartDataPoint } from '../types';
import { formatCurrency } from '../utils/formatters';

interface ChartProps {
  data: ChartDataPoint[];
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  // Optimization: If data is too large, sample it for the XAxis ticks, but keep all data for the lines
  const interval = data.length > 24 ? Math.ceil(data.length / 12) : 0;

  return (
    <div className="w-full h-[400px] bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-6 pl-2">Evolução do Patrimônio</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
          <XAxis 
            dataKey="label" 
            tickMargin={10} 
            tick={{fontSize: 12, fill: '#6b7280'}}
            stroke="#9ca3af"
            interval={interval} // Only show some labels to avoid clutter
            hide={data.length > 60 && interval === 0} // Hide if too dense and calculation fails
          />
          <YAxis 
            tickFormatter={(value) => 
              new Intl.NumberFormat('pt-BR', { notation: "compact", compactDisplay: "short" }).format(value)
            }
            tick={{fontSize: 12, fill: '#6b7280'}}
            stroke="#9ca3af"
          />
          <Tooltip 
            formatter={(value: number) => [formatCurrency(value), '']}
            labelStyle={{ color: '#374151', fontWeight: 'bold' }}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          <Area 
            type="monotone" 
            dataKey="total" 
            name="Valor Total" 
            stroke="#10b981" 
            fillOpacity={1} 
            fill="url(#colorTotal)" 
            strokeWidth={2}
          />
          <Area 
            type="monotone" 
            dataKey="invested" 
            name="Total Investido" 
            stroke="#6366f1" 
            fillOpacity={1} 
            fill="url(#colorInvested)" 
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
