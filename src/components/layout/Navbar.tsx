import React from 'react';

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    'Overview',
    'Drafts Queue',
    'Email Performance',
    'Trigger Schedule',
    'Rep Performance',
    'Sample Emails'
  ];

  return (
    <nav className="bg-white rounded-lg shadow-lg border border-gray-200 mx-4 sm:mx-6 lg:mx-8 mt-4">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex space-x-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`px-6 py-3 font-medium text-sm rounded-lg min-w-[120px] text-center transition-colors duration-200 ${
                activeTab === tab
                  ? 'bg-orange-500 text-white border border-orange-600 shadow-md'
                  : 'bg-white text-gray-700 hover:text-orange-600 hover:border hover:border-orange-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 