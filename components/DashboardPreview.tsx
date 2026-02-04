
import React from 'react';
import { 
  Home, 
  BarChart2, 
  CreditCard, 
  User, 
  Search, 
  Settings, 
  Bell, 
  TrendingUp, 
  TrendingDown,
  Globe,
  Wallet,
  ShoppingBag,
  MoreVertical,
  ChevronRight
} from 'lucide-react';

const DashboardPreview: React.FC = () => {
  return (
    <div className="bg-[#0f111a] rounded-2xl border border-white/10 overflow-hidden flex flex-col md:flex-row h-[800px] shadow-2xl relative">
      {/* 1. Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 bg-[#0f111a] p-6 hidden lg:flex flex-col">
        <div className="flex items-center space-x-2 mb-10 px-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white">V</div>
          <span className="font-bold text-white text-sm tracking-widest uppercase">Vision UI</span>
        </div>
        
        <nav className="flex-1 space-y-2">
          {[
            { icon: Home, label: 'Dashboard', active: true },
            { icon: BarChart2, label: 'Tables', active: false },
            { icon: CreditCard, label: 'Billing', active: false },
            { icon: User, label: 'Profile', active: false },
          ].map((item, i) => (
            <div 
              key={i} 
              className={`flex items-center space-x-3 p-3 rounded-xl transition-all cursor-pointer ${
                item.active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-sm font-semibold">{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="mt-auto bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:scale-125 transition-transform">
            <div className="w-12 h-12 rounded-full bg-white blur-xl" />
          </div>
          <p className="text-white text-sm font-bold mb-1 relative z-10">Need help?</p>
          <p className="text-blue-100 text-[11px] mb-3 relative z-10">Please check our docs</p>
          <button className="w-full py-2 bg-white text-blue-700 text-[11px] font-bold rounded-xl relative z-10 hover:bg-gray-100 transition-colors uppercase">Documentation</button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 bg-[#0a0b14] relative">
        {/* Background Gradients for Vision UI look */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-10%] w-[30%] h-[30%] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

        {/* 2. Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sticky top-0 bg-[#0a0b14]/80 backdrop-blur-xl z-20 py-2">
          <div>
            <div className="flex items-center text-xs text-gray-500 space-x-1 mb-1">
              <span>Pages</span>
              <span>/</span>
              <span className="text-gray-200">Dashboard</span>
            </div>
            <h2 className="text-lg font-bold text-white">Dashboard</h2>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Type here..." 
                className="bg-[#0f111a] border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs w-48 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <Settings className="w-4 h-4 hover:text-white cursor-pointer" />
              <Bell className="w-4 h-4 hover:text-white cursor-pointer" />
              <div className="flex items-center space-x-1 hover:text-white cursor-pointer group">
                <div className="w-7 h-7 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30 group-hover:bg-blue-500/30 transition-colors">
                   <User className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-xs font-bold hidden sm:inline">Sign In</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Today's Money", value: "$53,000", change: "+55%", up: true, icon: Wallet },
            { label: "Today's Users", value: "2,300", change: "+3%", up: true, icon: Globe },
            { label: "New Clients", value: "+3,462", change: "-2%", up: false, icon: ShoppingBag },
            { label: "Total Sales", value: "$103,430", change: "+5%", up: true, icon: BarChart2 },
          ].map((stat, i) => (
            <div key={i} className="bg-[#121520]/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-all group">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
                  <div className="flex items-baseline space-x-2 mt-1">
                    <h3 className="text-xl font-bold text-white tracking-tight">{stat.value}</h3>
                    <span className={`text-[11px] font-bold ${stat.up ? 'text-green-400' : 'text-red-400'}`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 4. Sales Table */}
          <div className="lg:col-span-2 bg-[#121520]/80 backdrop-blur-md rounded-2xl border border-white/10 p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-lg font-bold text-white mb-1">Projects</h4>
                <div className="flex items-center space-x-1 text-xs text-gray-500">
                  <TrendingUp className="w-3 h-3 text-green-400" />
                  <span className="font-bold">30 done</span>
                  <span>this month</span>
                </div>
              </div>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <MoreVertical className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5">
                    <th className="pb-3 font-bold">Companies</th>
                    <th className="pb-3 font-bold">Budget</th>
                    <th className="pb-3 font-bold">Status</th>
                    <th className="pb-3 font-bold">Completion</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    { name: "Vision UI Dashboard", budget: "$14,000", status: "Working", prog: 60, icon: "V" },
                    { name: "Add Progress Track", budget: "$3,000", status: "Canceled", prog: 10, icon: "A" },
                    { name: "Fix Platform Errors", budget: "Not set", status: "Done", prog: 100, icon: "F" },
                    { name: "Launch Mobile App", budget: "$20,500", status: "Working", prog: 80, icon: "L" },
                    { name: "Add New Pricing", budget: "$4,000", status: "Done", prog: 100, icon: "N" },
                  ].map((row, i) => (
                    <tr key={i} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center font-bold text-xs text-white border border-white/10">
                            {row.icon}
                          </div>
                          <span className="font-bold text-white">{row.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-xs font-semibold text-gray-300">{row.budget}</td>
                      <td className="py-4">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          row.status === 'Working' ? 'bg-blue-600/20 text-blue-400' : 
                          row.status === 'Done' ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'
                        }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="w-24">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold text-white">{row.prog}%</span>
                          </div>
                          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500 rounded-full transition-all duration-1000" 
                              style={{ width: `${row.prog}%` }} 
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. Profile Section (Mini View) */}
          <div className="space-y-6">
            <div className="bg-[#121520]/80 backdrop-blur-md rounded-2xl border border-white/10 p-6 flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-blue-600/40 to-indigo-700/40" />
              <div className="relative mt-10">
                <img 
                  src="https://picsum.photos/seed/user-vision/150/150" 
                  alt="Avatar" 
                  className="w-20 h-20 rounded-full border-4 border-[#121520] shadow-xl group-hover:scale-105 transition-transform" 
                />
              </div>
              <h4 className="mt-4 text-lg font-bold text-white">Mark Johnson</h4>
              <p className="text-xs text-gray-500 font-medium">CEO / Co-Founder</p>
              
              <div className="grid grid-cols-3 gap-8 w-full mt-8 border-t border-white/10 pt-6">
                <div>
                  <p className="text-lg font-bold text-white">253</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Posts</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">4.3k</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Followers</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">128</p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Following</p>
                </div>
              </div>
              
              <button className="w-full mt-8 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95 uppercase tracking-wider">
                View Full Profile
              </button>
            </div>

            <div className="bg-[#121520]/80 backdrop-blur-md rounded-2xl border border-white/10 p-6">
              <h4 className="text-sm font-bold text-white mb-6 uppercase tracking-widest">Invoices</h4>
              <div className="space-y-5">
                {[
                  { date: "March, 01, 2024", id: "#MS-415642", price: "$180" },
                  { date: "February, 10, 2024", id: "#RV-126749", price: "$250" },
                  { date: "January, 05, 2024", id: "#FB-212562", price: "$560" },
                ].map((inv, i) => (
                  <div key={i} className="flex items-center justify-between group cursor-pointer">
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">{inv.date}</p>
                      <p className="text-[10px] text-gray-500 font-medium">{inv.id}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-xs font-bold text-gray-300">{inv.price}</span>
                      <div className="flex items-center text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:underline">
                        PDF <ChevronRight className="w-3 h-3 ml-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPreview;
