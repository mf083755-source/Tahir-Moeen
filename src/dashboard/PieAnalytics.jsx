import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "ERP", value: 40 },
  { name: "Inventory", value: 25 },
  { name: "HRMS", value: 20 },
  { name: "Imports", value: 15 },
];

const COLORS = [
  "#22d3ee",
  "#10b981",
  "#a855f7",
  "#facc15",
];

export default function PieAnalytics() {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={90}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}