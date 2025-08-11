import React from 'react';

const DraftsQueue: React.FC = () => {
  const drafts = [
    {
      company: 'TechCo Ltd',
      contact: 'john@techco.ie',
      triggerType: 'Printer -> Supplies',
      recommendation: 'Paper Bundle + Toner',
      draftAge: '3h ago',
      rep: 'Keith'
    },
    {
      company: 'GreenShift Recycling',
      contact: 'sarah@greenshift.ie',
      triggerType: 'Furniture -> Supplies',
      recommendation: 'Whiteboard Accessories',
      draftAge: '2h ago',
      rep: 'Lynn'
    },
    {
      company: 'Dublin Law Associates',
      contact: 'admin@dublinlaw.ie',
      triggerType: 'Dormant Reactivation',
      recommendation: 'Office Supplies Bundle',
      draftAge: '1h ago',
      rep: 'Robbie'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 mx-4 sm:mx-6 lg:mx-8 mt-4">
      {/* Header Section */}
      <div className="p-6 border-b border-orange-300">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Title and Filters */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              <h2 className="text-xl font-bold text-gray-900">Drafts Awaiting Approval</h2>
            </div>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Rep:</label>
                <select className="text-sm border border-gray-300 rounded px-3 py-1 bg-white">
                  <option>All Reps</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Category:</label>
                <select className="text-sm border border-gray-300 rounded px-3 py-1 bg-white">
                  <option>All Categories</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Priority:</label>
                <select className="text-sm border border-gray-300 rounded px-3 py-1 bg-white">
                  <option>All</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded hover:bg-gray-200 transition-colors">
              Export
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded hover:bg-orange-600 transition-colors">
              Approve All Safe
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Company</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Trigger Type</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Recommendation</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Draft Age</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Rep</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {drafts.map((draft, index) => (
              <tr key={index} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-bold text-gray-900">{draft.company}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {draft.contact}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {draft.triggerType}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {draft.recommendation}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-3 py-1 text-xs font-medium text-white bg-orange-500 rounded-full">
                    {draft.draftAge}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                  {draft.rep}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex gap-2">
                    <button className="px-3 py-1 text-xs font-medium text-white bg-orange-500 rounded hover:bg-orange-600 transition-colors">
                      Review
                    </button>
                    <button className="px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded hover:bg-gray-200 transition-colors">
                      Quick Send
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DraftsQueue; 