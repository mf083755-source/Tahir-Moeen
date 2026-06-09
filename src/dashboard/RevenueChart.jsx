import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

const data = [
  { month: "Jan", revenue: 25 },
  { month: "Feb", revenue: 40 },
  { month: "Mar", revenue: 35 },
  { month: "Apr", revenue: 60 },
  { month: "May", revenue: 75 },
  { month: "Jun", revenue: 90 },
];

const colors = [
  "#22d3ee",
  "#38bdf8",
  "#60a5fa",
  "#818cf8",
  "#a855f7",
  "#c084fc",
];

export default function RevenueChart() {
  return (
    <div>

      <div className="flex justify-between items-center mb-6">

        <div>

          <h3 className="text-2xl font-black">
            Revenue Performance
          </h3>

          <p className="text-slate-400 mt-1">
            Monthly ERP Growth Analysis
          </p>

        </div>

        <div className="text-right">

          <h3 className="text-3xl font-black text-green-400">
            +42%
          </h3>

          <p className="text-slate-500 text-sm">
            Annual Growth
          </p>

        </div>

      </div>

      <div className="h-80">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid
              stroke="#1e293b"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="month"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip
              contentStyle={{
                background: "#0f172a",
                border: "1px solid #334155",
                borderRadius: "16px",
              }}
            />

            <Bar
              dataKey="revenue"
              radius={[12, 12, 0, 0]}
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={colors[index]}
                />
              ))}
            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}