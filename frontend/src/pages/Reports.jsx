import React from 'react';
import { FiDownload, FiCalendar } from 'react-icons/fi';

const ReportCard = ({ title, description, icon: Icon, lastGenerated }) => (
  <div className="bg-background-card p-6 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors">
    <div className="flex justify-between items-start">
      <div className="flex-1">
        <h3 className="text-lg font-medium text-white">{title}</h3>
        <p className="mt-1 text-sm text-gray-400">{description}</p>
        <div className="mt-4 flex items-center text-sm text-gray-500">
          <FiCalendar className="w-4 h-4 mr-1" />
          <span>Last generated: {lastGenerated}</span>
        </div>
      </div>
      <button className="ml-4 p-2 text-primary hover:text-primary-light transition-colors">
        <FiDownload className="w-5 h-5" />
      </button>
    </div>
  </div>
);

const Reports = () => {
  const reports = [
    {
      title: 'Sales Summary Report',
      description: 'Detailed analysis of sales performance and trends',
      lastGenerated: '2 hours ago',
    },
    {
      title: 'Inventory Status Report',
      description: 'Current stock levels and inventory movement',
      lastGenerated: '1 day ago',
    },
    {
      title: 'Low Stock Alert Report',
      description: 'Items that need reordering',
      lastGenerated: '12 hours ago',
    },
    {
      title: 'Revenue Analysis',
      description: 'Detailed revenue breakdown and comparisons',
      lastGenerated: '3 days ago',
    },
    {
      title: 'User Activity Report',
      description: 'System usage and user actions log',
      lastGenerated: '1 week ago',
    },
    {
      title: 'Order Fulfillment Report',
      description: 'Order processing and delivery performance',
      lastGenerated: '2 days ago',
    }
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Reports</h1>
        <p className="text-gray-400">Generate and download system reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <ReportCard
            key={index}
            {...report}
            icon={FiDownload}
          />
        ))}
      </div>
    </div>
  );
};

export default Reports;