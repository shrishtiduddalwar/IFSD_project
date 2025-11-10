import React from 'react';
import { FiBarChart2, FiTrendingUp, FiDollarSign, FiPackage, FiUsers, FiShoppingCart } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const StatCard = ({ icon: Icon, title, value, change, changeType, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className="bg-background-card p-6 rounded-lg border border-gray-800 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
  >
    <div className="flex justify-between items-start">
      <div>
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <motion.p
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: delay + 0.2 }}
          className="mt-2 text-2xl font-semibold text-white"
        >
          {value}
        </motion.p>
      </div>
      <div className="p-3 bg-primary/10 rounded-lg">
        <Icon className="w-6 h-6 text-primary" />
      </div>
    </div>
    <div className={`mt-4 flex items-center text-sm ${
      changeType === 'increase' ? 'text-green-400' : 'text-red-400'
    }`}>
      <motion.div
        initial={{ rotate: changeType === 'decrease' ? 180 : 0 }}
        animate={{ rotate: changeType === 'decrease' ? 180 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <FiTrendingUp className="w-4 h-4 mr-1" />
      </motion.div>
      <span>{change}% from last month</span>
    </div>
  </motion.div>
);

const Analytics = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$54,239',
      change: '12.5',
      changeType: 'increase',
      icon: FiDollarSign,
      delay: 0.1,
    },
    {
      title: 'Total Orders',
      value: '1,759',
      change: '8.2',
      changeType: 'increase',
      icon: FiShoppingCart,
      delay: 0.2,
    },
    {
      title: 'Average Order Value',
      value: '$32.50',
      change: '3.1',
      changeType: 'decrease',
      icon: FiBarChart2,
      delay: 0.3,
    },
    {
      title: 'Active Users',
      value: '892',
      change: '5.8',
      changeType: 'increase',
      icon: FiUsers,
      delay: 0.4,
    },
  ];

  const revenueData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue',
        data: [3000, 5000, 4000, 6000, 5500, 6500],
        fill: true,
        backgroundColor: 'rgba(224, 105, 228, 0.1)',
        borderColor: 'rgba(224, 105, 228, 0.8)',
        tension: 0.4,
      },
    ],
  };

  const orderData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Orders',
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: 'rgba(138, 43, 226, 0.8)',
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'rgba(255, 255, 255, 0.8)',
        bodyColor: 'rgba(255, 255, 255, 0.8)',
        borderColor: 'rgba(224, 105, 228, 0.3)',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.6)',
        },
      },
    },
  };

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent mb-2">
          Analytics Overview
        </h1>
        <p className="text-gray-400">Track your business performance and growth</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-background-card p-6 rounded-lg border border-gray-800 hover:border-primary/30 transition-all duration-300"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Revenue Trend</h2>
          <div className="h-64">
            <Line data={revenueData} options={chartOptions} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-background-card p-6 rounded-lg border border-gray-800 hover:border-primary/30 transition-all duration-300"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Orders by Day</h2>
          <div className="h-64">
            <Bar data={orderData} options={chartOptions} />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div className="bg-background-card p-6 rounded-lg border border-gray-800 hover:border-primary/30 transition-all duration-300">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
                className="flex items-center p-3 rounded-lg bg-background-surface/50 border border-gray-800"
              >
                <div className="p-2 rounded-full bg-primary/10">
                  <FiPackage className="w-4 h-4 text-primary" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-white">New order received</p>
                  <p className="text-xs text-gray-400">2 minutes ago</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-background-card p-6 rounded-lg border border-gray-800 hover:border-primary/30 transition-all duration-300">
          <h3 className="text-lg font-semibold text-white mb-4">Top Products</h3>
          <div className="space-y-3">
            {[
              { name: 'Product A', value: '$12,500', growth: '+15%' },
              { name: 'Product B', value: '$8,300', growth: '+10%' },
              { name: 'Product C', value: '$6,780', growth: '+8%' },
            ].map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + (i * 0.1) }}
                className="flex items-center justify-between p-3 rounded-lg bg-background-surface/50 border border-gray-800"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-medium">{i + 1}</span>
                  </div>
                  <span className="ml-3 text-sm text-white">{product.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{product.value}</p>
                  <p className="text-xs text-green-400">{product.growth}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-background-card p-6 rounded-lg border border-gray-800 hover:border-primary/30 transition-all duration-300">
          <h3 className="text-lg font-semibold text-white mb-4">Performance</h3>
          <div className="space-y-4">
            {[
              { label: 'Sales Target', value: 85 },
              { label: 'Customer Satisfaction', value: 92 },
              { label: 'Inventory Level', value: 78 },
            ].map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1 + (i * 0.1) }}
                className="space-y-2"
              >
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{metric.label}</span>
                  <span className="text-white">{metric.value}%</span>
                </div>
                <div className="h-2 bg-background-surface rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${metric.value}%` }}
                    transition={{ duration: 1, delay: 1.1 + (i * 0.1) }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;