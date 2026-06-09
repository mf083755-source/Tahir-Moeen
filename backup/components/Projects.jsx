import {
  FaProjectDiagram,
  FaUsersCog,
  FaBoxes,
  FaShip,
  FaChartBar,
  FaTachometerAlt,
} from "react-icons/fa";

const projects = [
  {
    title: "ERP Implementations",
    icon: <FaProjectDiagram size={35} />,
    desc: "End-to-end ERP implementation across multiple business functions.",
  },
  {
    title: "HRMS Solutions",
    icon: <FaUsersCog size={35} />,
    desc: "Attendance, payroll, employee lifecycle and HR automation.",
  },
  {
    title: "Stock Optimization",
    icon: <FaBoxes size={35} />,
    desc: "Inventory control, valuation and warehouse management.",
  },
  {
    title: "Import Management",
    icon: <FaShip size={35} />,
    desc: "Import documentation, shipment tracking and costing workflows.",
  },
  {
    title: "Custom Reporting",
    icon: <FaChartBar size={35} />,
    desc: "Advanced SQL reports, KPIs and management dashboards.",
  },
  {
    title: "Dashboard Development",
    icon: <FaTachometerAlt size={35} />,
    desc: "Executive dashboards and business intelligence solutions.",
  },
];

export default function Projects() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Projects & Achievements
        </h2>

        <p className="text-center text-slate-400 mb-12">
          Key areas of contribution and implementation experience
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#111827] border border-slate-800 rounded-2xl p-8 hover:border-cyan-400 transition-all duration-300"
            >
              <div className="text-cyan-400 mb-5">
                {project.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-slate-400">
                {project.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}