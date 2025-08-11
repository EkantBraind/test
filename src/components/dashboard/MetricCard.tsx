import React from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  detail: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  change, 
  changeType, 
  detail 
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
      <div className="flex items-baseline space-x-2 mb-2">
        <span className="text-3xl font-bold text-orange-600">{value}</span>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          changeType === 'positive' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {change}
        </span>
      </div>
      <p className="text-sm text-gray-600">{detail}</p>
    </div>
  );
};

export default MetricCard; 