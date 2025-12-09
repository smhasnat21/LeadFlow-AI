import React from 'react';
import { LayoutDashboard, MessageSquare, Settings, Users, BarChart3, Radio } from 'lucide-react';
import { COLORS } from '../constants';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inbox', label: 'Lead Inbox', icon: MessageSquare },
    { id: 'contacts', label: 'CRM Contacts', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div 
      className="h-screen w-64 fixed left-0 top-0 flex flex-col text-white shadow-xl z-10"
      style={{ backgroundColor: COLORS.deepGreen }}
    >
      <div className="p-6 flex items-center space-x-3 border-b border-opacity-20 border-white">
        <div className="bg-white p-2 rounded-lg">
          <Radio className="w-6 h-6" style={{ color: COLORS.deepGreen }} />
        </div>
        <span className="text-xl font-bold tracking-wide">LeadFlow AI</span>
      </div>

      <nav className="flex-1 mt-6 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-white bg-opacity-20 shadow-lg font-medium' 
                  : 'hover:bg-white hover:bg-opacity-10 opacity-80 hover:opacity-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-opacity-20 border-white">
        <div className="flex items-center space-x-3 bg-opacity-20 bg-black p-3 rounded-lg">
          <div className="w-10 h-10 rounded-full bg-white text-gray-800 flex items-center justify-center font-bold">
            JD
          </div>
          <div>
            <p className="text-sm font-semibold">John Doe</p>
            <p className="text-xs opacity-70">Admin Agent</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;