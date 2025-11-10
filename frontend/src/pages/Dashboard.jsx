import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Layout from '../components/Layout';
import {
  FiCheckCircle,
  FiTruck,
  FiPackage,
  FiFileText,
  FiAlertCircle,
  FiInfo,
  FiChevronDown,
} from 'react-icons/fi';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalItems: 0,
    totalCategories: 0,
    lowStockItems: 0,
    outOfStockItems: 0,
    totalValue: 0,
    quantityInHand: 0,
    quantityToBeReceived: 0,
    monthlyGrowth: 12.5,
    weeklyOrders: 156,
  });
  const [lowStockItems, setLowStockItems] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [chartData, setChartData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Inventory Value',
        data: [30000, 35000, 32000, 38000, 42000, 45000],
        borderColor: '#7928ca',
        backgroundColor: 'rgba(121, 40, 202, 0.1)',
        tension: 0.4,
      }
    ]
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsResponse, itemsResponse, allItemsResponse] = await Promise.all([
        api.get('/items/dashboard/stats'),
        api.get('/items?lowStock=true'),
        api.get('/items'),
      ]);
      setStats({
        ...statsResponse.data,
        quantityInHand: allItemsResponse.data.reduce((sum, item) => sum + item.quantity, 0),
        quantityToBeReceived: 0, // This would come from purchase orders in a real app
      });
      setLowStockItems(itemsResponse.data);
      setAllItems(allItemsResponse.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate active items percentage (items with quantity > 0)
  const activeItemsCount = allItems.filter((item) => item.quantity > 0).length;
  const activeItemsPercentage = allItems.length > 0 
    ? Math.round((activeItemsCount / allItems.length) * 100) 
    : 0;

  // Mock sales activity data (in a real app, this would come from the backend)
  const salesActivity = [
    { label: 'TO BE PACKED', value: '228', unit: 'Qty', color: 'text-blue-600', icon: FiCheckCircle },
    { label: 'TO BE SHIPPED', value: '6', unit: 'Pkgs', color: 'text-red-600', icon: FiTruck },
    { label: 'TO BE DELIVERED', value: '10', unit: 'Pkgs', color: 'text-green-600', icon: FiPackage },
    { label: 'TO BE INVOICED', value: '474', unit: 'Qty', color: 'text-blue-600', icon: FiFileText },
  ];

  // Mock top selling items (in a real app, this would come from the backend)
  const topSellingItems = [
    { name: 'Sample Product 1', quantity: 171, image: '' },
    { name: 'Sample Product 2', quantity: 45, image: '' },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Sales Activity */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sales Activity</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {salesActivity.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`text-2xl ${activity.color}`} />
                  </div>
                  <div className={`text-3xl font-bold ${activity.color} mb-1`}>
                    {activity.value}
                  </div>
                  <div className="text-sm text-gray-600">{activity.unit}</div>
                  <div className="text-sm font-medium text-gray-700 mt-2">{activity.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inventory Summary */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Inventory Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="text-sm text-gray-600 mb-2">QUANTITY IN HAND</div>
              <div className="text-3xl font-bold text-gray-900">
                {stats.quantityInHand.toLocaleString()}
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
              <div className="text-sm text-gray-600 mb-2">QUANTITY TO BE RECEIVED</div>
              <div className="text-3xl font-bold text-gray-900">
                {stats.quantityToBeReceived.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Product Details */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">PRODUCT DETAILS</h2>
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
              <div>
                <div className="text-red-600 text-sm font-medium mb-1">Low Stock Items</div>
                <div className="text-2xl font-bold text-gray-900">{stats.lowStockItems}</div>
              </div>
              <div>
                <div className="text-gray-600 text-sm font-medium mb-1">All Item Group</div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalCategories}</div>
              </div>
              <div>
                <div className="text-gray-600 text-sm font-medium mb-1">All Items</div>
                <div className="text-2xl font-bold text-gray-900">{stats.totalItems}</div>
              </div>
              <div>
                <div className="flex items-center space-x-1 text-red-600 text-sm font-medium mb-1">
                  <span>Unconfirmed Items</span>
                  <FiInfo className="text-xs" />
                </div>
                <div className="text-2xl font-bold text-gray-900">0</div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-24 h-24">
                  <svg className="transform -rotate-90 w-24 h-24">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-200"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${(activeItemsPercentage / 100) * 251.2} 251.2`}
                      className="text-green-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-900">{activeItemsPercentage}%</div>
                      <div className="text-xs text-gray-500">Active Items</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Selling Items */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">TOP SELLING ITEMS</h2>
              <div className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer hover:text-gray-900">
                <span>Previous Year</span>
                <FiChevronDown />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="space-y-4">
                {topSellingItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center">
                      <FiPackage className="text-gray-600 text-2xl" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-600">{item.quantity} pcs</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Purchase Order */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">PURCHASE ORDER</h2>
              <div className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer hover:text-gray-900">
                <span>This Month</span>
                <FiChevronDown />
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-sm text-gray-600 mb-2">Quantity Ordered</div>
              <div className="text-4xl font-bold text-blue-600">0.00</div>
            </div>
          </div>
        </div>

        {/* Sales Order */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">SALES ORDER</h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Channel
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Draft
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Confirmed
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Packed
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Shipped
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Direct sales
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">0</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">0</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">0</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        {lowStockItems.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Low Stock Alerts</h2>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Item Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Current Stock
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Threshold
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {lowStockItems.slice(0, 5).map((item) => (
                      <tr key={item._id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{item.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{item.category}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{item.quantity}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{item.lowStockThreshold}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              item.quantity === 0
                                ? 'bg-red-100 text-red-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                          >
                            {item.quantity === 0 ? 'Out of Stock' : 'Low Stock'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">${item.price.toFixed(2)}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
