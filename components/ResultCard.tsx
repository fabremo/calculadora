import React from 'react';

interface ResultCardProps {
  label: string;
  value: string;
  type?: 'neutral' | 'highlight' | 'accent';
}

const ResultCard: React.FC<ResultCardProps> = ({ label, value, type = 'neutral' }) => {
  const getColors = () => {
    switch (type) {
      case 'highlight':
        return 'bg-emerald-50 border-emerald-200 text-emerald-800';
      case 'accent':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className={`p-6 rounded-xl border ${getColors()} flex flex-col items-center justify-center text-center shadow-sm transition-transform hover:scale-105 duration-200`}>
      <span className="text-sm font-medium uppercase tracking-wider opacity-80 mb-2">{label}</span>
      <span className="text-2xl sm:text-3xl font-bold">{value}</span>
    </div>
  );
};

export default ResultCard;
