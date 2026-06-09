import {
  FaBoxes,
  FaUsers,
  FaChartBar,
  FaProjectDiagram,
} from "react-icons/fa";

const kpis = [
  {
    title: "ERP Modules",
    value: "15+",
    icon: <FaBoxes size={30} />,
  },
  {
    title: "Reports Developed",
    value: "500+",
    icon: <FaChartBar size={30} />,
  },
  {
    title: "Projects Delivered",
    value: "50+",
    icon: <FaProjectDiagram size={30} />,
  },
  {
    title: "Users Trained",
    value: "1000+",
    icon: <FaUsers size={30} />,
  },
];

export default function KPISection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Executive Dashboard
        </h2>

        <p className="text-slate-400 text-center mb-14">
          Enterprise Performance Indicators
        </p>

        <div className="grid md:grid-cols-4 gap-6">

          {kpis.map((item, index) => (
            <div
              key={index}
              className="
              bg-white/5
              backdrop-blur-lg
              border
              border-cyan-500/20
              rounded-3xl
              p-8
              hover:scale-105
              hover:border-cyan-400
              transition-all
              duration-300
              "
            >
              <div className="text-cyan-400 mb-5">
                {item.icon}
              </div>

              <h3 className="text-slate-400">
                {item.title}
              </h3>

              <div className="text-5xl font-bold mt-4">
                {item.value}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}