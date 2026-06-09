  export default function ProjectsShowcase() {
  const projects = [
    {
      title: "ERP Implementation",
      desc: "Sales, Purchase, Accounts, Inventory & Financial Management",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
      status: "Completed",
    },
    {
      title: "HRMS Automation",
      desc: "Attendance, Payroll, Leave & Employee Lifecycle Management",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978",
      status: "Live",
    },
    {
      title: "Import Management",
      desc: "Shipment Tracking, Costing & Clearance Monitoring",
      image:
        "https://images.unsplash.com/photo-1578575437130-527eed3abbec",
      status: "Completed",
    },
    {
      title: "Business Intelligence",
      desc: "Executive Dashboards, KPIs & Decision Support Analytics",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      status: "Live",
    },
  ];

  return (
    <div className="dashboard-card p-6">

      <div className="flex items-center justify-between mb-6">

        <h3 className="text-2xl font-black">
          Featured Projects
        </h3>

        <span className="text-cyan-400 text-sm">
          Enterprise Solutions
        </span>

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {projects.map((project, index) => (
          <div
            key={index}
            className="dashboard-card overflow-hidden group"
          >

            <div className="relative overflow-hidden">

              <img
                src={project.image}
                alt={project.title}
                className="
                  h-56
                  w-full
                  object-cover
                  transition-all
                  duration-700
                  group-hover:scale-110
                "
              />

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-[#070B14]
                  via-transparent
                  to-transparent
                "
              />

              <span
                className="
                  absolute
                  top-4
                  right-4
                  px-3
                  py-1
                  rounded-full
                  text-xs
                  font-semibold
                  bg-green-500/20
                  text-green-400
                  border
                  border-green-500/30
                "
              >
                {project.status}
              </span>

            </div>

            <div className="p-5">

              <h4 className="text-xl font-black">
                {project.title}
              </h4>

              <p className="text-slate-400 mt-3">
                {project.desc}
              </p>

              <button
                className="
                  mt-5
                  px-4
                  py-2
                  rounded-xl
                  bg-cyan-500/10
                  text-cyan-400
                  border
                  border-cyan-500/20
                  hover:bg-cyan-500/20
                  transition-all
                "
              >
                View Details
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
