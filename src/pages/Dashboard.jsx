import React, { useState } from 'react';
import { 
  Users, 
  ShoppingCart, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Search,
  Filter,
  Menu as MenuIcon,
  X,
  User,
  MapPin,
  CreditCard,
  Phone,
  Mail,
  Eye,
  ChevronDown,
  ChevronUp,
  Edit
} from 'lucide-react';
import Sidebar from '../components/Sidebar';

// Dashboard Content Component
const DashboardContent = ({ isMobileOpen, setIsMobileOpen }) => {
  const [timeRange, setTimeRange] = useState('today');
  const [expandedOrderId, setExpandedOrderId] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for stat cards
  const statsData = {
    totalCustomers: {
      value: 1242,
      change: 12.5,
      isPositive: true,
      icon: Users,
      color: 'blue'
    },
    totalSales: {
      value: 342,
      change: -2.3,
      isPositive: false,
      icon: ShoppingCart,
      color: 'green'
    },
    totalAmount: {
      value: 45890,
      change: 8.1,
      isPositive: true,
      icon: DollarSign,
      color: 'purple'
    }
  };

  // Mock data for incomplete orders (only pending and processing)
  const [incompleteOrders, setIncompleteOrders] = useState([
    {
      id: 'ORD-001',
      customer: 'John Smith',
      items: 3,
      amount: 149.99,
      date: '2024-01-15',
      time: '14:30',
      customerDetails: {
        name: 'John Smith',
        email: 'john.smith@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Main St, Anytown, USA'
      },
      itemsList: [
        { name: 'Margherita Pizza', quantity: 1, price: 12.99 },
        { name: 'Caesar Salad', quantity: 1, price: 8.99 },
        { name: 'Garlic Bread', quantity: 1, price: 4.99 }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '123 Main St, Anytown, USA',
      notes: 'No extra cheese on pizza'
    },
    {
      id: 'ORD-002',
      customer: 'Sarah Johnson',
      items: 5,
      amount: 299.50,
      date: '2024-01-15',
      time: '13:15',
      customerDetails: {
        name: 'Sarah Johnson',
        email: 'sarah.j@example.com',
        phone: '+1 (555) 987-6543',
        address: '456 Oak Ave, Somewhere, USA'
      },
      itemsList: [
        { name: 'Grilled Salmon', quantity: 2, price: 18.99 },
        { name: 'Chocolate Cake', quantity: 1, price: 6.99 },
        { name: 'Red Wine', quantity: 1, price: 24.99 },
        { name: 'Caesar Salad', quantity: 1, price: 8.99 }
      ],
      paymentMethod: 'PayPal',
      deliveryAddress: '456 Oak Ave, Somewhere, USA',
      notes: 'Dietary restrictions: Gluten-free'
    },
    {
      id: 'ORD-003',
      customer: 'Mike Wilson',
      items: 2,
      amount: 89.99,
      date: '2024-01-15',
      time: '11:45',
      customerDetails: {
        name: 'Mike Wilson',
        email: 'mike.w@example.com',
        phone: '+1 (555) 456-7890',
        address: '789 Pine Rd, Nowhere, USA'
      },
      itemsList: [
        { name: 'Beef Burger', quantity: 1, price: 10.99 },
        { name: 'French Fries', quantity: 1, price: 3.99 }
      ],
      paymentMethod: 'Cash on Delivery',
      deliveryAddress: '789 Pine Rd, Nowhere, USA',
      notes: 'Extra ketchup please'
    },
    {
      id: 'ORD-005',
      customer: 'Robert Brown',
      items: 4,
      amount: 199.99,
      date: '2024-01-14',
      time: '10:30',
      customerDetails: {
        name: 'Robert Brown',
        email: 'robert.b@example.com',
        phone: '+1 (555) 345-6789',
        address: '654 Maple Dr, Somewhere, USA'
      },
      itemsList: [
        { name: 'Margherita Pizza', quantity: 2, price: 12.99 },
        { name: 'Garlic Bread', quantity: 1, price: 4.99 },
        { name: 'Caesar Salad', quantity: 1, price: 8.99 }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '654 Maple Dr, Somewhere, USA',
      notes: 'Deliver by 7 PM'
    }
  ]);

  // Filter orders based on search query
  const filteredOrders = incompleteOrders.filter(order => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    return (
      order.id.toLowerCase().includes(query) ||
      order.customer.toLowerCase().includes(query) ||
      order.customerDetails.email.toLowerCase().includes(query)
    );
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const StatCard = ({ title, value, change, isPositive, icon: Icon, color }) => {
    const colorClasses = {
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      purple: 'from-purple-500 to-purple-600'
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 transition-all duration-300 hover:shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {title.includes('Amount') ? formatCurrency(value) : value.toLocaleString()}
            </p>
            <div className={`flex items-center mt-2 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              <span>{Math.abs(change)}% {isPositive ? 'increase' : 'decrease'}</span>
            </div>
          </div>
          <div className={`p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} text-white shadow-md`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
    );
  };

  const toggleOrderDetails = (orderId) => {
    if (expandedOrderId === orderId) {
      setExpandedOrderId(null);
    } else {
      setExpandedOrderId(orderId);
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  return (
    <div className="flex-1 min-h-screen bg-gray-50 p-4 md:p-6 overflow-auto transition-all duration-300">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-30 p-2 rounded-lg bg-white shadow-md hover:bg-gray-100 transition-colors"
      >
        <MenuIcon className="w-6 h-6 text-gray-600" />
      </button>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 mt-16 lg:mt-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {Object.entries(statsData).map(([key, data]) => (
          <StatCard
            key={key}
            title={key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            value={data.value}
            change={data.change}
            isPositive={data.isPositive}
            icon={data.icon}
            color={data.color}
          />
        ))}
      </div>

      {/* Incomplete Orders Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Incomplete Orders</h2>
            <p className="text-gray-600 text-sm mt-1">Orders that require attention</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Orders Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Order ID</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Customer</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Items</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Amount</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Date & Time</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <React.Fragment key={order.id}>
                    <tr 
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => toggleOrderDetails(order.id)}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center">
                          <span className="font-medium text-gray-900">{order.id}</span>
                          {expandedOrderId === order.id ? (
                            <ChevronUp className="w-4 h-4 ml-2 text-gray-500" />
                          ) : (
                            <ChevronDown className="w-4 h-4 ml-2 text-gray-500" />
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-gray-900">{order.customer}</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-gray-600">{order.items} items</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-medium text-gray-900">{formatCurrency(order.amount)}</span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-gray-600">
                          <div>{new Date(order.date).toLocaleDateString()}</div>
                          <div className="text-gray-400">{order.time}</div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                          <button 
                            onClick={() => handleViewOrder(order)}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                    {expandedOrderId === order.id && (
                      <tr className="bg-gray-50">
                        <td colSpan="6" className="p-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Customer Information */}
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                                <User className="w-5 h-5 mr-2" />
                                Customer Information
                              </h3>
                              <div className="space-y-3">
                                <div className="flex items-start">
                                  <User className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                  <div>
                                    <p className="text-sm text-gray-500">Name</p>
                                    <p className="text-gray-900">{order.customerDetails.name}</p>
                                  </div>
                                </div>
                                <div className="flex items-start">
                                  <Mail className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                  <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <p className="text-gray-900">{order.customerDetails.email}</p>
                                  </div>
                                </div>
                                <div className="flex items-start">
                                  <Phone className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                  <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <p className="text-gray-900">{order.customerDetails.phone}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            
                            {/* Delivery Information */}
                            <div className="bg-white rounded-lg p-4 border border-gray-200">
                              <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                                <MapPin className="w-5 h-5 mr-2" />
                                Delivery Information
                              </h3>
                              <div className="space-y-3">
                                <div className="flex items-start">
                                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                  <div>
                                    <p className="text-sm text-gray-500">Delivery Address</p>
                                    <p className="text-gray-900">{order.deliveryAddress}</p>
                                  </div>
                                </div>
                                <div className="flex items-start">
                                  <ShoppingCart className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                  <div>
                                    <p className="text-sm text-gray-500">Number of Items</p>
                                    <p className="text-gray-900">{order.items} items</p>
                                  </div>
                                </div>
                                {order.notes && (
                                  <div className="flex items-start">
                                    <Edit className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                                    <div>
                                      <p className="text-sm text-gray-500">Special Notes</p>
                                      <p className="text-gray-900">{order.notes}</p>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          {/* Order Items */}
                          <div className="mt-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Order Items</h3>
                            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                              <table className="w-full">
                                <thead className="bg-gray-50">
                                  <tr>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Item</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Quantity</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Price</th>
                                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Total</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                  {order.itemsList.map((item, index) => (
                                    <tr key={index}>
                                      <td className="py-3 px-4 text-gray-900">{item.name}</td>
                                      <td className="py-3 px-4 text-gray-600">{item.quantity}</td>
                                      <td className="py-3 px-4 text-gray-600">{formatCurrency(item.price)}</td>
                                      <td className="py-3 px-4 text-gray-900 font-medium">{formatCurrency(item.price * item.quantity)}</td>
                                    </tr>
                                  ))}
                                  <tr className="bg-gray-50">
                                    <td colSpan="3" className="py-3 px-4 text-sm font-medium text-gray-900">Total</td>
                                    <td className="py-3 px-4 text-sm font-bold text-gray-900">{formatCurrency(order.amount)}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 px-6 text-center">
                    <div className="text-gray-500">No orders found matching your search</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between p-6 border-t border-gray-200">
          <div className="text-sm text-gray-600 mb-4 lg:mb-0">
            Showing {filteredOrders.length} of {incompleteOrders.length} incomplete orders
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Previous
            </button>
            <button className="px-3 py-1.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
              1
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Order Details: {selectedOrder.id}</h2>
              <button
                onClick={() => setShowOrderDetails(false)}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Order Date & Time */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Order Date & Time</h3>
                  <div className="text-gray-900">
                    <div>{new Date(selectedOrder.date).toLocaleDateString()}</div>
                    <div className="text-gray-500">{selectedOrder.time}</div>
                  </div>
                </div>
                
                {/* Total Amount */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Total Amount</h3>
                  <div className="text-xl font-bold text-gray-900">{formatCurrency(selectedOrder.amount)}</div>
                </div>
                
                {/* Payment Method */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Payment Method</h3>
                  <div className="flex items-center text-gray-900">
                    <CreditCard className="w-5 h-5 mr-2" />
                    {selectedOrder.paymentMethod}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Customer Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Customer Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <User className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">Name</p>
                        <p className="text-gray-900">{selectedOrder.customerDetails.name}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="text-gray-900">{selectedOrder.customerDetails.email}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="text-gray-900">{selectedOrder.customerDetails.phone}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Delivery Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    Delivery Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <MapPin className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">Delivery Address</p>
                        <p className="text-gray-900">{selectedOrder.deliveryAddress}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <ShoppingCart className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                      <div>
                        <p className="text-sm text-gray-500">Number of Items</p>
                        <p className="text-gray-900">{selectedOrder.items} items</p>
                      </div>
                    </div>
                    {selectedOrder.notes && (
                      <div className="flex items-start">
                        <Edit className="w-5 h-5 text-gray-400 mt-0.5 mr-3" />
                        <div>
                          <p className="text-sm text-gray-500">Special Notes</p>
                          <p className="text-gray-900">{selectedOrder.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Order Items */}
              <div className="mt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Order Items</h3>
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Item</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Quantity</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Price</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {selectedOrder.itemsList.map((item, index) => (
                        <tr key={index}>
                          <td className="py-3 px-4 text-gray-900">{item.name}</td>
                          <td className="py-3 px-4 text-gray-600">{item.quantity}</td>
                          <td className="py-3 px-4 text-gray-600">{formatCurrency(item.price)}</td>
                          <td className="py-3 px-4 text-gray-900 font-medium">{formatCurrency(item.price * item.quantity)}</td>
                        </tr>
                      ))}
                      <tr className="bg-gray-50">
                        <td colSpan="3" className="py-3 px-4 text-sm font-medium text-gray-900">Total</td>
                        <td className="py-3 px-4 text-sm font-bold text-gray-900">{formatCurrency(selectedOrder.amount)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowOrderDetails(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Main Dashboard Component with Layout
const Dashboard = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        setIsCollapsed={setIsSidebarCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      {/* Main Content */}
      <DashboardContent 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
    </div>
  );
};

export default Dashboard;