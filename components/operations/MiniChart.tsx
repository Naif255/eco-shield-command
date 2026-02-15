import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface MiniChartProps {
  mission: 'floods' | 'fires' | 'pests';
  color: string;
}

const generateData = (mission: 'floods' | 'fires' | 'pests') => {
  const baseData = {
    floods: [
      { time: '00:00', value: 1.2 },
      { time: '04:00', value: 1.4 },
      { time: '08:00', value: 1.8 },
      { time: '12:00', value: 2.1 },
      { time: '16:00', value: 2.4 },
      { time: '20:00', value: 2.3 },
      { time: 'Now', value: 2.4 },
    ],
    fires: [
      { time: 'Mon', value: 35 },
      { time: 'Tue', value: 38 },
      { time: 'Wed', value: 42 },
      { time: 'Thu', value: 45 },
      { time: 'Fri', value: 48 },
      { time: 'Sat', value: 52 },
      { time: 'Now', value: 45 },
    ],
    pests: [
      { time: 'Week 1', value: 5 },
      { time: 'Week 2', value: 8 },
      { time: 'Week 3', value: 12 },
      { time: 'Week 4', value: 15 },
      { time: 'Week 5', value: 18 },
      { time: 'Week 6', value: 14 },
      { time: 'Now', value: 12 },
    ],
  };

  return baseData[mission];
};

const getLabel = (mission: 'floods' | 'fires' | 'pests') => {
  const labels = {
    floods: 'Water Level (m)',
    fires: 'Temperature (°C)',
    pests: 'Active Cases',
  };
  return labels[mission];
};

const MiniChart: React.FC<MiniChartProps> = ({ mission, color }) => {
  const data = generateData(mission);
  const label = getLabel(mission);

  return (
    <div>
      <p className="text-xs text-muted-foreground mb-2">{label}</p>
      <ResponsiveContainer width="100%" height={100}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`gradient-${mission}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
            axisLine={false}
            tickLine={false}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={`url(#gradient-${mission})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MiniChart;
