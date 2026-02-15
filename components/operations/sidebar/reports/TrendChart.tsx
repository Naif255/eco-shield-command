import React from 'react';
import { TrendingUp } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface ChartDataPoint {
  time: string;
  value: number;
}

interface TrendChartProps {
  data: ChartDataPoint[];
  color: string;
  title: string;
  titleAr: string;
  gradientId: string;
}

const TrendChart: React.FC<TrendChartProps> = ({
  data,
  color,
  title,
  titleAr,
  gradientId,
}) => {
  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" style={{ color }} />
        {title}
        <span className="text-xs arabic text-muted-foreground ml-auto font-bold" dir="rtl">
          {titleAr}
        </span>
      </h4>
      <div className="h-36 glass-card p-3 rounded-xl border border-border/30">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="time" stroke="#64748b" fontSize={9} />
            <YAxis stroke="#64748b" fontSize={9} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: `1px solid ${color}`,
                borderRadius: '8px',
                fontSize: '12px',
              }}
              labelStyle={{ color: '#94a3b8' }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendChart;
