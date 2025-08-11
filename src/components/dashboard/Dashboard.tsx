import React from 'react';
import MetricCard from './MetricCard';

const Dashboard: React.FC = () => {
  const metrics = [
    {
      title: 'DRAFTS PENDING',
      value: '247',
      change: '+23%',
      changeType: 'positive' as const,
      detail: 'Avg. wait time: 1.5 hours'
    },
    {
      title: 'EMAILS SENT TODAY',
      value: '342',
      change: '+15%',
      changeType: 'positive' as const,
      detail: '1,843 this month'
    },
    {
      title: 'POSITIVE REPLY RATE',
      value: '12.4%',
      change: '+2.1%',
      changeType: 'positive' as const,
      detail: 'Industry avg: 8.2%'
    },
    {
      title: 'REVENUE GENERATED',
      value: '€47.3K',
      change: '+18%',
      changeType: 'positive' as const,
      detail: 'This month'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <MetricCard
              key={index}
              title={metric.title}
              value={metric.value}
              change={metric.change}
              changeType={metric.changeType}
              detail={metric.detail}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 