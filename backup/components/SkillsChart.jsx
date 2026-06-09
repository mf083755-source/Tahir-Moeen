import Chart from "react-apexcharts";

export default function SkillsChart() {
  const options = {
    chart: {
      toolbar: {
        show: false,
      },
      background: "transparent",
    },

    xaxis: {
      categories: [
        "Stock",
        "Import",
        "HRMS",
        "Reports",
        "ERPNext",
        "Analysis",
      ],
      labels: {
        style: {
          colors: "#94A3B8",
        },
      },
    },

    yaxis: {
      show: false,
    },

    theme: {
      mode: "dark",
    },

    stroke: {
      width: 3,
    },

    fill: {
      opacity: 0.3,
    },

    markers: {
      size: 5,
    },
  };

  const series = [
    {
      name: "Expertise",
      data: [95, 90, 96, 98, 92, 94],
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          ERP Expertise Matrix
        </h2>

        <div className="bg-[#111827] rounded-3xl p-8 border border-slate-800">
          <Chart
            options={options}
            series={series}
            type="radar"
            height={500}
          />
        </div>

      </div>
    </section>
  );
}