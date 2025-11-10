import React, { useState } from 'react';
import { 
  FiPlus, 
  FiEye, 
  FiTrash2, 
  FiSearch, 
  FiCalendar, 
  FiClock, 
  FiFilter,
  FiDollarSign,
  FiPackage,
  FiEdit2,
  FiCheck,
  FiX
} from 'react-icons/fi';
import { motion } from 'framer-motion';

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [showFilters, setShowFilters] = useState(false);

  // Example products data for new order form
  const [availableProducts] = useState([
    { id: 1, name: 'Product A', price: 299.99, stock: 50 },
    { id: 2, name: 'Product B', price: 199.99, stock: 30 },
    { id: 3, name: 'Product C', price: 399.99, stock: 25 },
  ]);

  // Example orders data (replace with actual API data)
  const [orders, setOrders] = useState([
    {
      id: 1,
      orderNumber: 'ORD001',
      customerName: 'John Doe',
      date: '2023-11-10',
      status: 'Pending',
      total: 599.98,
      items: [
        { id: 1, name: 'Product A', quantity: 2, price: 299.99 }
      ]
    },
    {
      id: 2,
      orderNumber: 'ORD002',
      customerName: 'Jane Smith',
      date: '2023-11-09',
      status: 'Completed',
      total: 199.99,
      items: [
        { id: 2, name: 'Product B', quantity: 1, price: 199.99 }
      ]
    }
  ]);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'processing':
        return 'text-blue-400 bg-blue-400/10';
      case 'completed':
        return 'text-green-400 bg-green-400/10';
      case 'cancelled':
        return 'text-red-400 bg-red-400/10';
      case 'shipped':
        return 'text-purple-400 bg-purple-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? { ...order, status: newStatus }
        : order
    ));
  };

  const calculateTotal = (items) => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleAddItem = (order, product) => {
    if (!order.items.some(item => item.id === product.id)) {
      const newItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      };
      const updatedOrder = {
        ...order,
        items: [...order.items, newItem],
        total: order.total + product.price
      };
      setSelectedOrder(updatedOrder);
    }
  };

  const handleRemoveItem = (order, productId) => {
    const removedItem = order.items.find(item => item.id === productId);
    const updatedOrder = {
      ...order,
      items: order.items.filter(item => item.id !== productId),
      total: order.total - (removedItem.price * removedItem.quantity)
    };
    setSelectedOrder(updatedOrder);
  };

  const handleQuantityChange = (order, productId, newQuantity) => {
    const updatedItems = order.items.map(item =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, newQuantity) }
        : item
    );
    setSelectedOrder({
      ...order,
      items: updatedItems,
      total: calculateTotal(updatedItems)
    });
  };

  return (
    <div className="p-6 bg-background min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-light to-secondary bg-clip-text text-transparent">
          Orders Management
        </h1>
        <button
          onClick={() => setShowOrderModal(true)}
          className="flex items-center px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
        >
          <FiPlus className="mr-2" />
          New Order
        </button>
      </div>

      {/* Search */}
      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex gap-4 flex-wrap">
          <div className="flex-1">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders by ID or customer name..."
                className="w-full pl-10 pr-4 py-2 bg-background-surface border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center px-4 py-2 bg-background-surface border border-gray-700 rounded-lg hover:border-primary/50 transition-colors text-white"
          >
            <FiFilter className="mr-2" />
            Filters
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-background-surface border border-gray-700 rounded-lg"
          >
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
              >
                <option value="date">Order Date</option>
                <option value="total">Order Total</option>
                <option value="status">Status</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Order</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full px-3 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
              >
                <option value="desc">Newest First</option>
                <option value="asc">Oldest First</option>
              </select>
            </div>
          </motion.div>
        )}
      </div>

      {/* Orders Table */}
      <div className="bg-background-surface border border-gray-700 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-background-card">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Order #</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {orders
                .filter(order =>
                  order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  order.customerName.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((order) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-800/50"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{order.orderNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white">{order.customerName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      <div className="flex items-center">
                        <FiCalendar className="mr-2" />
                        {order.date}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">${order.total.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setShowOrderModal(true);
                        }}
                        className="text-blue-400 hover:text-blue-300 mr-3"
                      >
                        <FiEye />
                      </button>
                      <button
                        onClick={() => {
                          setOrders(orders.filter(o => o.id !== order.id));
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </motion.tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details/Edit Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center overflow-y-auto py-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background-surface p-6 rounded-lg shadow-xl max-w-4xl w-full m-4"
          >
            <h2 className="text-xl font-semibold text-white mb-4">
              {selectedOrder ? `Order Details - ${selectedOrder.orderNumber}` : 'New Order'}
            </h2>
            <div className="space-y-6">
              {selectedOrder ? (
                <>
                  {/* Order Header */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-background p-4 rounded-lg">
                      <p className="text-sm text-gray-400 mb-1">Order Number</p>
                      <p className="text-lg text-white font-semibold">{selectedOrder.orderNumber}</p>
                    </div>
                    <div className="bg-background p-4 rounded-lg">
                      <p className="text-sm text-gray-400 mb-1">Customer</p>
                      <p className="text-lg text-white font-semibold">{selectedOrder.customerName}</p>
                    </div>
                    <div className="bg-background p-4 rounded-lg">
                      <p className="text-sm text-gray-400 mb-1">Date</p>
                      <div className="flex items-center">
                        <FiCalendar className="mr-2 text-gray-400" />
                        <p className="text-lg text-white font-semibold">{selectedOrder.date}</p>
                      </div>
                    </div>
                  </div>

                  {/* Status Update */}
                  <div className="bg-background p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-white">Order Status</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.status)}`}>
                        {selectedOrder.status}
                      </span>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {['pending', 'processing', 'shipped', 'completed', 'cancelled'].map((status) => (
                        <button
                          key={status}
                          onClick={() => handleUpdateStatus(selectedOrder.id, status)}
                          className={`px-3 py-1 rounded-lg text-sm font-medium capitalize transition-colors
                            ${selectedOrder.status === status 
                              ? getStatusColor(status)
                              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                            }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="bg-background rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-medium text-white">Order Items</h3>
                      <button
                        onClick={() => setShowOrderModal(true)}
                        className="text-primary hover:text-primary/80 text-sm flex items-center"
                      >
                        <FiPlus className="mr-1" /> Add Item
                      </button>
                    </div>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-background-surface rounded-lg border border-gray-700">
                          <div className="flex items-center flex-1">
                            <div className="mr-4">
                              <p className="text-white font-medium">{item.name}</p>
                              <p className="text-sm text-gray-400">${item.price.toFixed(2)} each</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center bg-background rounded-lg">
                              <button
                                onClick={() => handleQuantityChange(selectedOrder, item.id, item.quantity - 1)}
                                className="px-2 py-1 text-gray-400 hover:text-white"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => handleQuantityChange(selectedOrder, item.id, parseInt(e.target.value))}
                                className="w-16 px-2 py-1 text-center bg-transparent text-white border-x border-gray-700"
                              />
                              <button
                                onClick={() => handleQuantityChange(selectedOrder, item.id, item.quantity + 1)}
                                className="px-2 py-1 text-gray-400 hover:text-white"
                              >
                                +
                              </button>
                            </div>
                            <p className="text-white font-medium w-24 text-right">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                              onClick={() => handleRemoveItem(selectedOrder, item.id)}
                              className="text-red-400 hover:text-red-300"
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="bg-background p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-white mb-4">Order Summary</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-400">
                        <span>Subtotal</span>
                        <span>${selectedOrder.total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Tax (10%)</span>
                        <span>${(selectedOrder.total * 0.1).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Shipping</span>
                        <span>$10.00</span>
                      </div>
                      <div className="pt-2 mt-2 border-t border-gray-700">
                        <div className="flex justify-between text-lg font-semibold text-white">
                          <span>Total</span>
                          <span>${(selectedOrder.total * 1.1 + 10).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                // New Order Form
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Customer Name</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Phone</label>
                      <input
                        type="tel"
                        className="w-full px-3 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Shipping Address</label>
                      <textarea
                        className="w-full px-3 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-white"
                        rows="2"
                        required
                      ></textarea>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-white mb-4">Select Products</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {availableProducts.map((product) => (
                        <div
                          key={product.id}
                          className="p-4 bg-background border border-gray-700 rounded-lg hover:border-primary/50 transition-colors cursor-pointer"
                          onClick={() => handleAddItem(selectedOrder || { items: [], total: 0 }, product)}
                        >
                          <h4 className="text-white font-medium">{product.name}</h4>
                          <p className="text-gray-400 text-sm">${product.price.toFixed(2)}</p>
                          <p className="text-sm text-gray-400">Stock: {product.stock}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </form>
              )}
            </div>
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setShowOrderModal(false);
                  setSelectedOrder(null);
                }}
                className="px-4 py-2 text-gray-300 hover:text-white transition-colors"
              >
                Close
              </button>
              {!selectedOrder && (
                <button
                  className="px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
                >
                  Create Order
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Orders;