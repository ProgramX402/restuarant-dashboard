import React, { useState } from 'react';
import { 
  Menu as MenuIcon,
  Bell,
  Search,
  Filter,
  CheckCircle,
  Clock,
  X,
  User,
  MapPin,
  CreditCard,
  Phone,
  Mail,
  Eye,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import Sidebar from '../components/Sidebar';

// Notification Item Component
const NotificationItem = ({ notification, onMarkAsRead, onViewDetails, onExpand }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  const handleExpand = () => {
    setIsExpanded(!isExpanded);
    onExpand(notification.id);
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md ${!notification.read ? 'border-l-4 border-l-primary-500' : ''}`}>
      <div className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-full ${!notification.read ? 'bg-primary-100' : 'bg-gray-100'}`}>
              <Bell className={`w-5 h-5 ${!notification.read ? 'text-primary-600' : 'text-gray-500'}`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900">New Order Received</h3>
                <span className="text-xs text-gray-500">{formatTimeAgo(notification.timestamp)}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Order #{notification.id} from {notification.customer}
              </p>
              <div className="flex items-center mt-2 text-sm">
                <span className="font-medium text-gray-900">{notification.items} items</span>
                <span className="mx-2 text-gray-400">•</span>
                <span className="font-medium text-primary-600">{notification.amount}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {!notification.read && (
              <button
                onClick={() => onMarkAsRead(notification.id)}
                className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Mark as Read"
              >
                <CheckCircle className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => onViewDetails(notification)}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="View Details"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={handleExpand}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
              title={isExpanded ? "Collapse" : "Expand"}
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2 flex items-center">
                <User className="w-4 h-4 mr-2" />
                Customer Information
              </h4>
              <div className="space-y-1 text-sm">
                <p className="text-gray-600"><span className="font-medium">Name:</span> {notification.customerDetails.name}</p>
                <p className="text-gray-600"><span className="font-medium">Email:</span> {notification.customerDetails.email}</p>
                <p className="text-gray-600"><span className="font-medium">Phone:</span> {notification.customerDetails.phone}</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-900 mb-2 flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Delivery Information
              </h4>
              <div className="space-y-1 text-sm">
                <p className="text-gray-600"><span className="font-medium">Address:</span> {notification.deliveryAddress}</p>
                <p className="text-gray-600"><span className="font-medium">Payment:</span> {notification.paymentMethod}</p>
                {notification.notes && (
                  <p className="text-gray-600"><span className="font-medium">Notes:</span> {notification.notes}</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Order Items</h4>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-500">Item</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-500">Quantity</th>
                    <th className="text-left py-2 px-3 text-xs font-medium text-gray-500">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {notification.itemsList.map((item, index) => (
                    <tr key={index}>
                      <td className="py-2 px-3 text-xs text-gray-900">{item.name}</td>
                      <td className="py-2 px-3 text-xs text-gray-600">{item.quantity}</td>
                      <td className="py-2 px-3 text-xs text-gray-900">{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Notifications Content Component
const NotificationsContent = ({ isMobileOpen, setIsMobileOpen }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 'ORD-001',
      customer: 'John Smith',
      items: 3,
      amount: '$149.99',
      status: 'pending',
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(), // 5 minutes ago
      read: false,
      customerDetails: {
        name: 'John Smith',
        email: 'john.smith@example.com',
        phone: '+1 (555) 123-4567',
        address: '123 Main St, Anytown, USA'
      },
      itemsList: [
        { name: 'Margherita Pizza', quantity: 1, price: '$12.99' },
        { name: 'Caesar Salad', quantity: 1, price: '$8.99' },
        { name: 'Garlic Bread', quantity: 1, price: '$4.99' }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '123 Main St, Anytown, USA',
      notes: 'No extra cheese on pizza'
    },
    {
      id: 'ORD-002',
      customer: 'Sarah Johnson',
      items: 5,
      amount: '$299.50',
      status: 'processing',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(), // 15 minutes ago
      read: false,
      customerDetails: {
        name: 'Sarah Johnson',
        email: 'sarah.j@example.com',
        phone: '+1 (555) 987-6543',
        address: '456 Oak Ave, Somewhere, USA'
      },
      itemsList: [
        { name: 'Grilled Salmon', quantity: 2, price: '$18.99' },
        { name: 'Chocolate Cake', quantity: 1, price: '$6.99' },
        { name: 'Red Wine', quantity: 1, price: '$24.99' },
        { name: 'Caesar Salad', quantity: 1, price: '$8.99' }
      ],
      paymentMethod: 'PayPal',
      deliveryAddress: '456 Oak Ave, Somewhere, USA',
      notes: 'Dietary restrictions: Gluten-free'
    },
    {
      id: 'ORD-003',
      customer: 'Mike Wilson',
      items: 2,
      amount: '$89.99',
      status: 'pending',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(), // 30 minutes ago
      read: true,
      customerDetails: {
        name: 'Mike Wilson',
        email: 'mike.w@example.com',
        phone: '+1 (555) 456-7890',
        address: '789 Pine Rd, Nowhere, USA'
      },
      itemsList: [
        { name: 'Beef Burger', quantity: 1, price: '$10.99' },
        { name: 'French Fries', quantity: 1, price: '$3.99' }
      ],
      paymentMethod: 'Cash on Delivery',
      deliveryAddress: '789 Pine Rd, Nowhere, USA',
      notes: 'Extra ketchup please'
    },
    {
      id: 'ORD-004',
      customer: 'Emily Davis',
      items: 1,
      amount: '$45.00',
      status: 'shipped',
      timestamp: new Date(Date.now() - 45 * 60000).toISOString(), // 45 minutes ago
      read: true,
      customerDetails: {
        name: 'Emily Davis',
        email: 'emily.davis@example.com',
        phone: '+1 (555) 234-5678',
        address: '321 Elm St, Anytown, USA'
      },
      itemsList: [
        { name: 'Vegetable Stir Fry', quantity: 1, price: '$12.99' },
        { name: 'Spring Rolls', quantity: 1, price: '$6.99' },
        { name: 'Jasmine Tea', quantity: 1, price: '$3.99' }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '321 Elm St, Anytown, USA',
      notes: 'No nuts in stir fry'
    },
    {
      id: 'ORD-005',
      customer: 'Robert Brown',
      items: 4,
      amount: '$199.99',
      status: 'processing',
      timestamp: new Date(Date.now() - 60 * 60000).toISOString(), // 1 hour ago
      read: true,
      customerDetails: {
        name: 'Robert Brown',
        email: 'robert.b@example.com',
        phone: '+1 (555) 345-6789',
        address: '654 Maple Dr, Somewhere, USA'
      },
      itemsList: [
        { name: 'Margherita Pizza', quantity: 2, price: '$12.99' },
        { name: 'Garlic Bread', quantity: 1, price: '$4.99' },
        { name: 'Caesar Salad', quantity: 1, price: '$8.99' }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '654 Maple Dr, Somewhere, USA',
      notes: 'Deliver by 7 PM'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.customer.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filter === 'all' || 
                         (filter === 'unread' && !notification.read) ||
                         (filter === 'read' && notification.read);
    
    return matchesSearch && matchesFilter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id) => {
    setNotifications(notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notification => 
      ({ ...notification, read: true })
    ));
  };

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleExpand = (id) => {
    // This function can be used to track expanded notifications if needed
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
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Bell className="w-8 h-8 text-primary-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Order Notifications</h1>
            <p className="text-gray-600 mt-1">View and manage new order notifications</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
          <button
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              unreadCount > 0
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <CheckCircle className="w-4 h-4" />
            <span>Mark All as Read</span>
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div className="flex items-center space-x-4 mb-4 lg:mb-0">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Notifications</option>
              <option value="unread">Unread Only</option>
              <option value="read">Read Only</option>
            </select>
          </div>
        </div>
        <div className="text-sm text-gray-600">
          Showing {filteredNotifications.length} of {notifications.length} notifications
          {unreadCount > 0 && (
            <span className="ml-2 text-primary-600 font-medium">
              ({unreadCount} unread)
            </span>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onMarkAsRead={handleMarkAsRead}
              onViewDetails={handleViewDetails}
              onExpand={handleExpand}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications found</h3>
            <p className="text-gray-600">
              {searchQuery || filter !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'You have no new order notifications'
              }
            </p>
          </div>
        )}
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
                {/* Order Status */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Order Status</h3>
                  <div className="flex items-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      selectedOrder.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      selectedOrder.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      selectedOrder.status === 'shipped' ? 'bg-purple-100 text-purple-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                    </span>
                  </div>
                </div>
                
                {/* Order Time */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Order Time</h3>
                  <div className="text-gray-900">
                    <div>{new Date(selectedOrder.timestamp).toLocaleDateString()}</div>
                    <div className="text-gray-500">{new Date(selectedOrder.timestamp).toLocaleTimeString()}</div>
                  </div>
                </div>
                
                {/* Total Amount */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Total Amount</h3>
                  <div className="text-xl font-bold text-gray-900">{selectedOrder.amount}</div>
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
                      <div className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex items-center justify-center">
                        <span className="text-xs font-bold">{selectedOrder.items}</span>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Number of Items</p>
                        <p className="text-gray-900">{selectedOrder.items} items</p>
                      </div>
                    </div>
                    {selectedOrder.notes && (
                      <div className="flex items-start">
                        <div className="w-5 h-5 text-gray-400 mt-0.5 mr-3 flex items-center justify-center">
                          <span className="text-xs">!</span>
                        </div>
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
                          <td className="py-3 px-4 text-gray-600">{item.price}</td>
                          <td className="py-3 px-4 text-gray-900 font-medium">
                            {(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-gray-50">
                        <td colSpan="3" className="py-3 px-4 text-sm font-medium text-gray-900">Total</td>
                        <td className="py-3 px-4 text-sm font-bold text-gray-900">{selectedOrder.amount}</td>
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

// Main Notifications Component with Layout
const Notifications = () => {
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
      <NotificationsContent 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
    </div>
  );
};

export default Notifications;