import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useAccessibility } from '../../context/AccessibilityContext';

function CustomTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;

  return (
    <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-lg text-xs">
      <div className="font-extrabold text-ink">{item.label}</div>
      <div className="text-[11px] text-muted mt-0.5">{item.date}</div>
      <div className="mt-1.5 font-bold text-primary-dark">
        {item.pct}% selesai ({item.completed}/{item.total} habit)
      </div>
    </div>
  );
}

export default function ConsistencyTrendChart({ data = [], height = 200 }) {
  const { reducedMotion } = useAccessibility();

  return (
    <div style={{ width: '100%', height }} aria-label="Grafik tren konsistensi 14 hari">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 8, left: -18, bottom: 4 }}
        >
          <defs>
            <linearGradient id="habitlyConsistencyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4CAF7D" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#4CAF7D" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#E8EFEA"
          />
          <XAxis
            dataKey="shortDate"
            axisLine={false}
            tickLine={false}
            interval={1}
            tick={{ fontSize: 10, fill: '#66736B', fontWeight: 600 }}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            tickFormatter={(v) => `${v}%`}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: '#66736B', fontWeight: 600 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="pct"
            stroke="#4CAF7D"
            strokeWidth={2.5}
            fill="url(#habitlyConsistencyGrad)"
            activeDot={{ r: 5, fill: '#28704E', stroke: '#FFFFFF', strokeWidth: 2 }}
            isAnimationActive={!reducedMotion}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
