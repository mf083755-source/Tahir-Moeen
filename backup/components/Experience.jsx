import { FaBriefcase } from "react-icons/fa";

export default function Experience() {
  const responsibilities = [
    "ERP Implementation",
    "Business Process Analysis",
    "Stock Management Solutions",
    "Import Management",
    "HRMS Implementation",
    "Custom Reports Development",
    "User Training & Support",
    "Workflow Automation",
  ];

  return (
    <section className="py-24 px-6 bg-[#0f172a]">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          Professional Experience
        </h2>

        <p className="text-center text-slate-400 mb-16">
          Current Position & Enterprise Contributions
        </p>

        <div className="relative border-l-2 border-cyan-500 ml-6">

          <div className="mb-12 ml-10">

            <div className="absolute -left-4 bg-cyan-500 p-2 rounded-full">
              <FaBriefcase />
            </div>

            <span className="text-cyan-400 font-semibold">
              Present
            </span>

            <h3 className="text-3xl font-bold mt-2">
              ERP Functional Consultant
            </h3>

            <h4 className="text-xl text-slate-300 mt-2">
              ATS Synthetic (Pvt) Ltd
            </h4>

            <p className="text-slate-400 mt-4 max-w-3xl">
              Working across multiple ERP modules including
              Inventory, HRMS, Purchase, Sales, Manufacturing,
              Accounts and Reporting Systems. Responsible for
              implementation, process optimization and business
              automation.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mt-8">

              {responsibilities.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#111827] border border-slate-800 rounded-xl p-4"
                >
                  {item}
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}