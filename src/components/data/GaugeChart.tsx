import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface GaugeChartProps {
  value: number;
  maxValue?: number;
  size?: number;
  status: 'green' | 'yellow' | 'orange' | 'red';
}

export const GaugeChart: React.FC<GaugeChartProps> = ({
  value,
  maxValue = 100,
  size = 120,
  status,
}) => {
  const percentage = Math.min((value / maxValue) * 100, 100);

  const data = [
    { value: percentage },
    { value: 100 - percentage },
  ];

  const colorMap = {
    green: '#22c55e',
    yellow: '#eab308',
    orange: '#f97316',
    red: '#ef4444',
  };

  const color = colorMap[status];

  return (
    <div className="relative inline-block" style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={0}
            innerRadius="70%"
            outerRadius="90%"
            dataKey="value"
            stroke="none"
          >
            <Cell fill={color} />
            <Cell fill="#e5e7eb" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center" style={{ marginTop: size * 0.15 }}>
          <div className="text-2xl font-bold text-gray-900">
            {percentage.toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  );
};
