import {
  FaBoxes,
  FaShip,
  FaUsers,
  FaShoppingCart,
  FaCashRegister,
  FaIndustry,
  FaFileInvoiceDollar,
  FaChartLine,
} from "react-icons/fa";

const modules = [
  {
    title: "Stock Management",
    icon: <FaBoxes size={35} />,
  },
  {
    title: "Import Management",
    icon: <FaShip size={35} />,
  },
  {
    title: "HRMS",
    icon: <FaUsers size={35} />,
  },
  {
    title: "Purchase",
    icon: <FaShoppingCart size={35} />,
  },
  {
    title: "Sales",
    icon: <FaCashRegister size={35} />,
  },
  {
    title: "Manufacturing",
    icon: <FaIndustry size={35} />,
  },
  {
    title: "Accounts",
    icon: <FaFileInvoiceDollar size={35} />,
  },
  {
    title: "Reporting & Analytics",
    icon: <FaChartLine size={35} />,
  },
];

export default function Modules() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-4">
          ERP Modules Expertise
        </h2>

        <p className="text-slate-400 text-center mb-12">
          Specialized across all major ERP business functions
        </p>

        <div className="grid md:grid-cols-4 gap-6">

          {modules.map((item, index) => (
            <div
              key={index}
              className="bg-[#111827] border border-slate-800 rounded-2xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-cyan-400 mb-5">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}