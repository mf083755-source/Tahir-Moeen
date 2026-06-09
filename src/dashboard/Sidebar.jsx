import {
  FaChartBar,
  FaBoxes,
  FaUsers,
  FaShip,
  FaFolder,
  FaEnvelope,
  FaChevronRight,
} from "react-icons/fa";

export default function Sidebar() {
  const menu = [
    { icon: <FaChartBar />, text: "Dashboard", count: "01" },
    { icon: <FaBoxes />, text: "Inventory", count: "02" },
    { icon: <FaUsers />, text: "HRMS", count: "03" },
    { icon: <FaShip />, text: "Imports", count: "04" },
    { icon: <FaFolder />, text: "Projects", count: "05" },
    { icon: <FaEnvelope />, text: "Contact", count: "06" },
  ];

  return (
    <aside
      className="
      fixed
      left-4
      top-4
      bottom-4
      w-[280px]
      rounded-[32px]
      bg-white/5
      backdrop-blur-2xl
      border
      border-white/10
      p-6
      shadow-2xl
      overflow-hidden
      "
    >
      {/* Logo Section */}

      <div className="mb-8">

        <div
          className="
          w-20
          h-20
          rounded-3xl
          bg-gradient-to-r
          from-cyan-500
          via-blue-500
          to-purple-600
          flex
          items-center
          justify-center
          text-3xl
          font-black
          mb-5
          shadow-lg
          "
        >
          MTM
        </div>

        <h1
          className="
          text-3xl
          font-black
          bg-gradient-to-r
          from-cyan-400
          via-blue-400
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          MTM ERP
        </h1>

        <p className="text-slate-500 text-sm mt-2">
          Enterprise Analytics Platform
        </p>

      </div>

      <div className="h-px bg-white/10 my-6"></div>

      {/* Menu */}

      <div className="space-y-3">

        {menu.map((item, index) => (
          <div
            key={index}
            className="
            group
            flex
            items-center
            gap-4
            px-4
            py-4
            rounded-2xl
            border
            border-transparent
            hover:border-cyan-500/20
            hover:bg-cyan-500/10
            transition-all
            duration-300
            cursor-pointer
            "
          >
            <span className="text-cyan-400 text-xl">
              {item.icon}
            </span>

            <span className="font-medium text-slate-200">
              {item.text}
            </span>

            <span className="ml-auto text-slate-500 text-xs">
              {item.count}
            </span>

            <FaChevronRight
              className="
              text-slate-600
              text-xs
              opacity-0
              group-hover:opacity-100
              transition-all
              "
            />
          </div>
        ))}

      </div>

      {/* KPI Widget */}

      <div
        className="
        mt-8
        rounded-3xl
        p-5
        bg-gradient-to-r
        from-cyan-500/10
        via-blue-500/10
        to-purple-500/10
        border
        border-cyan-500/20
        "
      >
        <p className="text-slate-400 text-sm">
          ERP Success Rate
        </p>

        <h3 className="text-3xl font-black text-cyan-400 mt-2">
          98%
        </h3>

        <div className="w-full h-2 bg-slate-800 rounded-full mt-4">
          <div className="w-[98%] h-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"></div>
        </div>
      </div>

      {/* Consultant Card */}

      <div className="absolute bottom-6 left-6 right-6">

        <div
          className="
          rounded-3xl
          p-5
          bg-gradient-to-r
          from-cyan-500/10
          to-blue-500/10
          border
          border-cyan-500/20
          "
        >
          <p className="text-cyan-400 text-xs uppercase">
            Consultant
          </p>

          <h3 className="font-bold mt-2 text-lg">
            Muhammad Tahir Moeen
          </h3>

          <p className="text-slate-400 text-sm mt-1">
            Senior ERP Functional Consultant
          </p>

          <div className="flex gap-2 mt-4">

            <div className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs">
              16+ Years
            </div>

            <div className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs">
              50+ Projects
            </div>

          </div>

        </div>

      </div>

    </aside>
  );
}
