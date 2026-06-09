export default function ModuleStatus() {
  const modules = [
    { name: "Inventory", progress: 98 },
    { name: "HRMS", progress: 95 },
    { name: "Imports", progress: 92 },
    { name: "Accounts", progress: 97 },
    { name: "Sales", progress: 99 },
    { name: "Manufacturing", progress: 90 },
  ];

  return (
    <div className="dashboard-card p-6">

      <div className="flex items-center justify-between mb-6">

        <h3 className="text-2xl font-black">
          ERP Module Health
        </h3>

        <span className="text-green-400 text-sm">
          All Systems Operational
        </span>

      </div>

      <div className="space-y-6">

        {modules.map((module, index) => (
          <div key={index}>

            <div className="flex justify-between mb-2">

              <span className="font-medium">
                {module.name}
              </span>

              <span className="text-cyan-400 font-bold">
                {module.progress}%
              </span>

            </div>

            <div className="h-3 bg-slate-800 rounded-full overflow-hidden">

              <div
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-400
                  via-blue-500
                  to-purple-500
                "
                style={{
                  width: `${module.progress}%`,
                }}
              />

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}
