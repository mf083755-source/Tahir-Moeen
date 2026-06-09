import {
  FaBriefcase,
  FaProjectDiagram,
  FaChartLine,
  FaCogs,
} from "react-icons/fa";

export default function StatsCards() {
  const stats = [
    {
      value: "16+",
      title: "Years Experience",
      color: "text-cyan-400",
      icon: <FaBriefcase />,
    },
    {
      value: "50+",
      title: "Projects Completed",
      color: "text-green-400",
      icon: <FaProjectDiagram />,
    },
    {
      value: "500+",
      title: "Reports Developed",
      color: "text-purple-400",
      icon: <FaChartLine />,
    },
    {
      value: "15+",
      title: "ERP Modules",
      color: "text-yellow-400",
      icon: <FaCogs />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {stats.map((item, index) => (
        <div
          key={index}
          className="
          dashboard-card
          p-6
          relative
          overflow-hidden
          "
        >

          <div
            className="
            absolute
            top-0
            right-0
            w-24
            h-24
            rounded-full
            bg-white/5
            blur-2xl
            "
          />

          <div className={`${item.color} text-3xl mb-4`}>
            {item.icon}
          </div>

          <h2
            className={`
              text-6xl
              font-black
              ${item.color}
            `}
          >
            {item.value}
          </h2>

          <p className="text-slate-400 mt-3">
            {item.title}
          </p>

        </div>
      ))}

    </div>
  );
}

