import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { TrendingUp, Users, Clock, AlertCircle } from 'lucide-react';
import { COLORS, MOCK_ANALYTICS, LEAD_SOURCE_DATA } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 space-y-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-[#4A7C59]">Executive Dashboard</h1>
        <p className="text-[#6B906F]">Real-time overview of lead performance and AI agent activity.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Leads', value: '1,284', change: '+12%', icon: Users },
          { label: 'Avg Response Time', value: '45s', change: '-18%', icon: Clock },
          { label: 'Conversion Rate', value: '24.8%', change: '+5%', icon: TrendingUp },
          { label: 'Pending Action', value: '14', change: 'Urgent', icon: AlertCircle },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border-l-4" style={{ borderColor: COLORS.deepGreen }}>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</h3>
              </div>
              <div className="p-2 rounded-lg bg-[#E2E2B6] bg-opacity-50">
                <stat.icon className="w-6 h-6" style={{ color: COLORS.deepGreen }} />
              </div>
            </div>
            <div className="mt-4 text-xs font-medium">
              <span className={stat.change.includes('-') || stat.change === 'Urgent' ? 'text-red-500' : 'text-green-600'}>
                {stat.change}
              </span>
              <span className="text-gray-400 ml-1">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Activity Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-gray-800">Weekly Lead Activity</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ANALYTICS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="leads" fill={COLORS.lightGreen} radius={[4, 4, 0, 0]} name="New Leads" />
                <Bar dataKey="responses" fill={COLORS.deepGreen} radius={[4, 4, 0, 0]} name="AI Responses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Source Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-gray-800">Leads by Platform</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={LEAD_SOURCE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {[COLORS.deepGreen, COLORS.midGreen, COLORS.lightGreen, COLORS.paleGreen].map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-6 mt-4">
            {LEAD_SOURCE_DATA.map((entry, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: [COLORS.deepGreen, COLORS.midGreen, COLORS.lightGreen, COLORS.paleGreen][index] }} 
                />
                <span className="text-sm text-gray-600">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;