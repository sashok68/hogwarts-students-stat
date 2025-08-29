import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { HouseStats } from '../types/Character';

interface StudentChartProps {
  data: HouseStats[];
}

const HOUSE_COLORS = {
  Gryffindor: '#7c2d12',
  Slytherin: '#15803d',
  Hufflepuff: '#eab308',
  Ravenclaw: '#1d4ed8'
};

const StudentChart: React.FC<StudentChartProps> = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.house,
    value: item.count,
    fill: HOUSE_COLORS[item.house as keyof typeof HOUSE_COLORS] || '#6b7280'
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="custom-tooltip">
          <p>{`${data.name}: ${data.value} студентов`}</p>
        </div>
      );
    }
    return null;
  };

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="14"
        fontWeight="bold"
      >
        {value}
      </text>
    );
  };

  if (data.length === 0) {
    return (
      <div className="chart-container">
        <h2>Статистика студентов по факультетам</h2>
        <div className="no-data">
          <p>Нет данных для отображения</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chart-container">
      <h2>Статистика студентов по факультетам</h2>
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={CustomLabel}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <div className="stats-summary">
        <p>Всего студентов: {data.reduce((sum, item) => sum + item.count, 0)}</p>
      </div>
    </div>
  );
};

export default StudentChart;
