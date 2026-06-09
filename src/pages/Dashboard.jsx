import ContactWidget from "../dashboard/ContactWidget";
import ProjectsShowcase from "../dashboard/ProjectsShowcase";
import TopStats from "../dashboard/TopStats";
import ActivityFeed from "../dashboard/ActivityFeed";
import ModuleStatus from "../dashboard/ModuleStatus";
import LiveClock from "../dashboard/LiveClock";
import {
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";
import RevenueChart from "../dashboard/RevenueChart";
import PieAnalytics from "../dashboard/PieAnalytics";
import AnalyticsChart from "../dashboard/AnalyticsChart";
import StatsCards from "../dashboard/StatsCards";
import Sidebar from "../dashboard/Sidebar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#070B14] text-white">
      <Sidebar />

      <main className="ml-[340px] p-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl xl:text-5xl font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              MTM ERP Command Center
            </h1>
            <p className="text-slate-400 mt-2">
              Muhammad Tahir Moeen | ERP Functional Consultant
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="dashboard-card px-5 py-3 flex items-center gap-2">
              <FaSearch />
              <span>Search</span>
            </div>
            <div className="dashboard-card p-4">
              <FaBell />
            </div>
            <div className="dashboard-card p-4">
              <FaUserCircle />
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <StatsCards />

        <div className="mt-8">
          <TopStats />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
          <div className="dashboard-card p-6 col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">ERP Performance Analytics</h3>
              <span className="text-green-400 font-semibold">▲ +18.5%</span>
            </div>
            <AnalyticsChart />
          </div>

          <div className="dashboard-card p-6">
            <h3 className="text-xl font-bold mb-4">Consultant Profile</h3>
            <div className="text-center">
              <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 p-1 mb-4">
                <img
                  src="/profile.jpg"
                  alt="Muhammad Tahir Moeen"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <h3 className="text-3xl font-black">Muhammad Tahir Moeen</h3>
            <p className="text-slate-400 mt-2">Senior ERP Functional Consultant</p>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="dashboard-card p-3 text-center">
                <h3 className="text-cyan-400 text-2xl font-bold">16+</h3>
                <p>Years</p>
              </div>
              <div className="dashboard-card p-3 text-center">
                <h3 className="text-green-400 text-2xl font-bold">50+</h3>
                <p>Projects</p>
              </div>
              <div className="dashboard-card p-3 text-center">
                <h3 className="text-purple-400 text-2xl font-bold">500+</h3>
                <p>Reports</p>
              </div>
              <div className="dashboard-card p-3 text-center">
                <h3 className="text-yellow-400 text-2xl font-bold">15+</h3>
                <p>Modules</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">
          <div className="dashboard-card p-6">
            <h3 className="text-xl font-bold mb-4">ERP Distribution</h3>
            <PieAnalytics />
          </div>

          <div className="dashboard-card p-6">
            <h3 className="text-xl font-bold mb-4">Recent Achievements</h3>
            <div className="space-y-3">
              <div className="dashboard-card p-4">✅ ERP Rollout Successfully Delivered</div>
              <div className="dashboard-card p-4">✅ 500+ SQL & Executive Reports Developed</div>
              <div className="dashboard-card p-4">✅ HRMS & Payroll Automation Completed</div>
              <div className="dashboard-card p-4">✅ Import Costing & Tracking System Deployed</div>
              <div className="dashboard-card p-4">✅ Executive KPI Dashboard Automation</div>
            </div>
          </div>
        </div>

        <div className="dashboard-card p-6 mt-8">
          <h3 className="text-xl font-bold mb-4">Revenue Performance</h3>
          <RevenueChart />
        </div>

        <div className="mt-8">
          <LiveClock />
        </div>

        <div className="mt-8">
          <ModuleStatus />
        </div>

        <div className="mt-8">
          <ActivityFeed />
        </div>

        <div className="mt-8">
          <ProjectsShowcase />
        </div>

        <div className="mt-8">
          <ContactWidget />
        </div>
      </main>
    </div>
  );
}

