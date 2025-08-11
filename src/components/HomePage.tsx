import React, { useState } from 'react';
import { Header, Navbar, Dashboard, AlertBanner, DraftsQueue } from './';

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <AlertBanner />
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />
      
      {/* Main Content Area */}
      <main>
        {activeTab === 'Overview' && <Dashboard />}
        {activeTab === 'Drafts Queue' && <DraftsQueue />}
        {activeTab === 'Email Performance' && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Email Performance</h2>
            <p className="text-gray-600">Email performance content will go here...</p>
          </div>
        )}
        {activeTab === 'Trigger Schedule' && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Trigger Schedule</h2>
            <p className="text-gray-600">Trigger schedule content will go here...</p>
          </div>
        )}
        {activeTab === 'Rep Performance' && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Rep Performance</h2>
            <p className="text-gray-600">Rep performance content will go here...</p>
          </div>
        )}
        {activeTab === 'Sample Emails' && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Sample Emails</h2>
            <p className="text-gray-600">Sample emails content will go here...</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage; 