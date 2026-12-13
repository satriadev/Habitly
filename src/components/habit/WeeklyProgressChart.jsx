import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { useAccessibility } from '../../context/AccessibilityContext';

function CustomTooltip({ active, payload, today }) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  const isToday = item.date === today;

  return (
    <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-lg text-xs">
      <div className="font-extrabold text-ink flex items-center gap-1.5">
        <span>{item.day}</span>
        {isToday && (
          <span className="px-1.5 py-0.5 rounded-md bg-primary/15 text-primary-dark text-[10px] font-bold">
            Hari Ini
          </span>
        )}
      </div>
      <div className="text-[11px] text-muted mt-0.5">{item.date}</div>
      <div className="mt-1.5 font-bold text-primary-dark">
        {item.completed}
        {item.total > 0 ? `/${item.total}` : ''} habit ({item.pct}%)
      </div>
    </div>
  );
}

function CustomXAxisTick({ x, y, payload, data, today }) {
  const item = data[payload.index];
  const isToday = item?.date === today;

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={12}
        textAnchor="middle"
        fill={isToday ? '#4CAF7D' : '#66736B'}
        fontSize={11}
        fontWeight={isToday ? 800 : 700}
      >
        {payload.value}
      </text>
    </g>
  );
}

export default function WeeklyProgressChart({
  data = [],
  today,
  height = 190,
  compact = false,
}) {
  const { reducedMotion } = useAccessibility();

  return (
    <div style={{ width: '100%', height }} aria-label="Grafik progress habit mingguan">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart
          data={data}
          margin={
            compact
              ? { top: 8, right: 4, left: 4, bottom: 4 }
              : { top: 10, right: 8, left: -24, bottom: 4 }
          }
        >
          {!compact && (
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E8EFEA"
            />
          )}
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            interval={0}
            tick={(props) => (
              <CustomXAxisTick {...props} data={data} today={today} />
            )}
          />
          {!compact && (
            <YAxis
              allowDecimals={false}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#66736B', fontWeight: 600 }}
            />
          )}
          <Tooltip
            content={<CustomTooltip today={today} />}
            cursor={{ fill: 'rgba(76, 175, 125, 0.08)', radius: 8 }}
          />
          <Bar
            dataKey="completed"
            radius={[8, 8, 4, 4]}
            maxBarSize={compact ? 32 : 42}
            minPointSize={4}
            isAnimationActive={!reducedMotion}
          >
            {data.map((entry) => {
              const isToday = entry.date === today;
              const fill = isToday
                ? '#4CAF7D'
                : entry.completed > 0
                ? '#9FD8BA'
                : '#E5E7EB';
              return <Cell key={entry.date} fill={fill} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
