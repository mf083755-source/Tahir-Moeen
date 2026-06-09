import {
  FaChartLine,
  FaBoxes,
  FaShip,
  FaUsers,
} from "react-icons/fa";

const projects = [
  {
    icon: <FaChartLine size={35} />,
    title: "ERP Implementation",
    subtitle: "Enterprise Resource Planning",
    description:
      "Implemented ERP solutions covering Sales, Purchase, Accounts, Inventory and Reporting modules.",
  },
  {
    icon: <FaBoxes size={35} />,
    title: "Inventory Management",
    subtitle: "Stock Control System",
    description:
      "Optimized warehouse operations, stock movement tracking and inventory visibility.",
  },
  {
    icon: <FaShip size={35} />,
    title: "Import Management",
    subtitle: "Supply Chain Automation",
    description:
      "Managed import costing, shipment tracking and documentation workflows.",
  },
  {
    icon: <FaUsers size={35} />,
    title: "HRMS Solutions",
    subtitle: "Human Resource Management",
    description:
      "Designed attendance, payroll, employee management and HR reporting systems.",
  },
];

export default function FeaturedProjects() {
  return (
     <section
  id="projects"
  className="py-28 px-6"
>

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-cyan-400 uppercase tracking-[4px] mb-4">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-6xl font-black">
            Featured Projects
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="
              group
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              rounded-3xl
              overflow-hidden
              hover:border-cyan-400
              hover:-translate-y-2
              transition-all
              duration-300
              "
            >

              <div
                className="
                h-48
                bg-gradient-to-br
                from-cyan-500/20
                via-blue-600/20
                to-cyan-500/10
                flex
                items-center
                justify-center
                "
              >

                <div
                  className="
                  w-20
                  h-20
                  rounded-3xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  flex
                  items-center
                  justify-center
                  "
                >
                  {project.icon}
                </div>

              </div>

              <div className="p-8">

                <p className="text-cyan-400 text-sm uppercase tracking-wider">
                  {project.subtitle}
                </p>

                <h3 className="text-3xl font-bold mt-3">
                  {project.title}
                </h3>

                <p className="text-slate-400 leading-8 mt-4">
                  {project.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}