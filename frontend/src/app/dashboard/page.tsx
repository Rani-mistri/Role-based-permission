
"use client";
import { FileText, MessageSquare, BarChart3, TrendingUp, Users, ArrowUpRight, Clock } from "lucide-react";
import { useAuth } from "@/src/context/AuthContext";

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#F1F5F9] p-4 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="relative overflow-hidden bg-linear-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-200/50">
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Welcome Back !, {user?.name || "Guest"}!
            </h1>
            <p className="mt-2 text-blue-100 opacity-90 max-w-md">
              Here is what's happening with your platform today. You have 3 new notifications.
            </p>
          </div>
          <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-[-20%] right-[10%] w-32 h-32 bg-indigo-400/20 rounded-full blur-2xl" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Blogs" value="1,284" change="+12%" icon={<FileText />} color="blue" />
          <StatCard title="Active Inquiries" value="48" change="+5%" icon={<MessageSquare />} color="orange" />
          <StatCard title="Total Users" value="8,542" change="+18%" icon={<Users />} color="green" />
          <StatCard title="Avg. Growth" value="24.8%" change="+2%" icon={<TrendingUp />} color="purple" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-900">Traffic Analytics</h3>
              <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-sm outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-64 w-full bg-slate-50 rounded-2xl border border-dashed border-slate-300 flex items-center justify-center text-slate-400">
               Graph Visualization Area
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Clock className="text-blue-600" size={20} /> Recent Activity
            </h3>
            <div className="space-y-6">
              <ActivityItem label="New Blog Post" time="2 mins ago" text="5 SEO Tips for 2024" />
              <ActivityItem label="User Support" time="15 mins ago" text="Ticket #4029 resolved" />
              <ActivityItem label="Security" time="1 hour ago" text="New login from London, UK" />
              <ActivityItem label="Billing" time="3 hours ago" text="Subscription renewed" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, change, icon, color }: any) => {
  const themes: any = {
    blue: "text-blue-600 bg-blue-50",
    orange: "text-orange-600 bg-orange-50",
    green: "text-emerald-600 bg-emerald-50",
    purple: "text-purple-600 bg-purple-50",
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-default">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${themes[color]}`}>{icon}</div>
        <div className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
          <ArrowUpRight size={14} /> {change}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
      </div>
    </div>
  );
};

const ActivityItem = ({ label, time, text }: any) => (
  <div className="relative pl-6 border-l-2 border-slate-100">
    <div className="absolute left-[-5px] top-1 w-2 h-2 rounded-full bg-blue-600" />
    <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">
      <span>{label}</span>
      <span>{time}</span>
    </div>
    <p className="text-sm font-semibold text-slate-700">{text}</p>
  </div>
);

export default DashboardPage;

