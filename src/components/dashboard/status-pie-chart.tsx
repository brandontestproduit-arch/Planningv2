"use client"

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const STATUS_COLORS = {
  "À écrire": "#CDB4FF", // primary-strong
  "En cours d’écriture": "#A98EEE",
  "À tourner": "#8B6DD7",
  "À monter": "#7C3AED", // accent
  "À poster": "#6D28D9", // accent-strong
  "OK": "#5A1EC9",
};

interface StatusPieChartProps {
  data: {
    status: string;
    count: number;
  }[];
}

export function StatusPieChart({ data }: StatusPieChartProps) {
  if (!data || data.length === 0) {
    return <div className="text-center text-muted-foreground">Aucune donnée à afficher.</div>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={100}
          fill="#8884d8"
          dataKey="count"
          nameKey="status"
          label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
            const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
            const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
            const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
            return (
              <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                {`${(percent * 100).toFixed(0)}%`}
              </text>
            );
          }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status] || '#8884d8'} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value, name) => [`${value} vidéos`, name]}
          contentStyle={{
            backgroundColor: 'hsl(var(--background))',
            borderColor: 'hsl(var(--border))',
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
