import {
  FaBoxes,
  FaUsers,
  FaChartLine,
  FaShip,
} from "react-icons/fa";

export default function TopStats() {
  const stats = [
    {
      icon: <FaBoxes />,
      title: "Inventory",
      value: "98%",
      color: "text-cyan-400",
      progress: "w-[98%]",
    },
    {
      icon: <FaUsers />,
      title: "HRMS",
      value: "95%",
      color: "text-green-400",
      progress: "w-[95%]",
    },
    {
      icon: <FaShip />,
      title: "Imports",
      value: "92%",
      color: "text-purple-400",
      progress: "w-[92%]",
    },
    {
      icon: <FaChartLine />,
      title: "Analytics",
      value: "99%",
      color: "text-yellow-400",
      progress: "w-[99%]",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      {stats.map((item, index) => (
        <div
          key={index}
          className="dashboard-card p-6"
        >

          <div className="flex justify-between items-center mb-4">

            <div className={`${item.color} text-3xl`}>
              {item.icon}
            </div>

            <span className={`${item.color} font-bold`}>
              {item.value}
            </span>

          </div>

          <h3 className="text-slate-300 font-semibold">
            {item.title}
          </h3>

          <div className="mt-4 h-3 bg-slate-800 rounded-full overflow-hidden">

            <div
              className={`
                h-full
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-purple-500
                ${item.progress}
              `}
            />

          </div>

        </div>
      ))}

    </div>
  );
}
