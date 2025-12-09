import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LeadInbox from './components/LeadInbox';
import { COLORS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'inbox':
        return <LeadInbox />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-500">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[#4A7C59] mb-2">Work in Progress</h2>
              <p>The {currentView} module is currently under development.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen font-sans text-gray-800" style={{ backgroundColor: COLORS.cream }}>
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      {/* Main Content Area */}
      <main className="ml-64 flex-1 h-screen overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;