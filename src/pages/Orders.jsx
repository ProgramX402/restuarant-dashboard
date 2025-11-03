import React, { useState } from 'react';
import { 
  Menu as MenuIcon,
  Search,
  Filter,
  CheckCircle,
  Clock,
  Package
} from 'lucide-react';
import Sidebar from '../components/Sidebar';

// Orders Content Component
const OrdersContent = ({ isMobileOpen, setIsMobileOpen }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data for orders
  const ordersData = [
    {
      id: 'ORD-001',
      customer: 'John Smith',
      items: 3,
      amount: 149.99,
      status: 'incomplete',
      date: '2024-01-15',
      time: '14:30',
      driverId: '',
      driverName: '',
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
      status: 'incomplete',
      date: '2024-01-15',
      time: '13:15',
      driverId: 'driver2',
      driverName: 'Sarah Driver',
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
      status: 'incomplete',
      date: '2024-01-15',
      time: '11:45',
      driverId: '',
      driverName: '',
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
      id: 'ORD-004',
      customer: 'Emily Davis',
      items: 1,
      amount: 45.00,
      status: 'incomplete',
      date: '2024-01-14',
      time: '16:20',
      driverId: 'driver4',
      driverName: 'Emily Driver',
      customerDetails: {
        name: 'Emily Davis',
        email: 'emily.davis@example.com',
        phone: '+1 (555) 234-5678',
        address: '321 Elm St, Anytown, USA'
      },
      itemsList: [
        { name: 'Vegetable Stir Fry', quantity: 1, price: 12.99 },
        { name: 'Spring Rolls', quantity: 1, price: 6.99 },
        { name: 'Jasmine Tea', quantity: 1, price: 3.99 }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '321 Elm St, Anytown, USA',
      notes: 'No nuts in stir fry'
    },
    {
      id: 'ORD-005',
      customer: 'Robert Brown',
      items: 4,
      amount: 199.99,
      status: 'incomplete',
      date: '2024-01-14',
      time: '10:30',
      driverId: '',
      driverName: '',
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
    },
    {
      id: 'ORD-006',
      customer: 'Lisa Anderson',
      items: 6,
      amount: 349.75,
      status: 'complete',
      date: '2024-01-13',
      time: '09:15',
      driverId: 'driver1',
      driverName: 'John Driver',
      customerDetails: {
        name: 'Lisa Anderson',
        email: 'lisa.anderson@example.com',
        phone: '+1 (555) 111-2222',
        address: '789 Pine Rd, Nowhere, USA'
      },
      itemsList: [
        { name: 'Grilled Salmon', quantity: 2, price: 18.99 },
        { name: 'Ribeye Steak', quantity: 2, price: 24.99 },
        { name: 'Chocolate Cake', quantity: 1, price: 6.99 },
        { name: 'Red Wine', quantity: 1, price: 24.99 }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '789 Pine Rd, Nowhere, USA',
      notes: 'Well done steak please'
    },
    {
      id: 'ORD-007',
      customer: 'David Miller',
      items: 2,
      amount: 79.99,
      status: 'incomplete',
      date: '2024-01-13',
      time: '15:45',
      driverId: '',
      driverName: '',
      customerDetails: {
        name: 'David Miller',
        email: 'david.miller@example.com',
        phone: '+1 (555) 333-4444',
        address: '321 Elm St, Anytown, USA'
      },
      itemsList: [
        { name: 'Beef Burger', quantity: 1, price: 10.99 },
        { name: 'French Fries', quantity: 1, price: 3.99 }
      ],
      paymentMethod: 'Cash on Delivery',
      deliveryAddress: '321 Elm St, Anytown, USA',
      notes: 'No onions please'
    },
    {
      id: 'ORD-008',
      customer: 'Jennifer Taylor',
      items: 3,
      amount: 129.50,
      status: 'incomplete',
      date: '2024-01-12',
      time: '11:20',
      driverId: 'driver3',
      driverName: 'Mike Driver',
      customerDetails: {
        name: 'Jennifer Taylor',
        email: 'jennifer.taylor@example.com',
        phone: '+1 (555) 555-6666',
        address: '456 Oak Ave, Somewhere, USA'
      },
      itemsList: [
        { name: 'Margherita Pizza', quantity: 1, price: 12.99 },
        { name: 'Caesar Salad', quantity: 1, price: 8.99 },
        { name: 'Garlic Bread', quantity: 1, price: 4.99 }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '456 Oak Ave, Somewhere, USA',
      notes: 'Extra dressing on salad'
    },
    {
      id: 'ORD-009',
      customer: 'Thomas Wilson',
      items: 1,
      amount: 39.99,
      status: 'complete',
      date: '2024-01-12',
      time: '14:10',
      driverId: 'driver2',
      driverName: 'Sarah Driver',
      customerDetails: {
        name: 'Thomas Wilson',
        email: 'thomas.wilson@example.com',
        phone: '+1 (555) 777-8888',
        address: '654 Maple Dr, Somewhere, USA'
      },
      itemsList: [
        { name: 'Vegetable Stir Fry', quantity: 1, price: 12.99 },
        { name: 'Spring Rolls', quantity: 1, price: 6.99 },
        { name: 'Jasmine Tea', quantity: 1, price: 3.99 }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '654 Maple Dr, Somewhere, USA',
      notes: 'No nuts in stir fry'
    },
    {
      id: 'ORD-010',
      customer: 'Amanda Garcia',
      items: 4,
      amount: 189.99,
      status: 'incomplete',
      date: '2024-01-11',
      time: '16:30',
      driverId: '',
      driverName: '',
      customerDetails: {
        name: 'Amanda Garcia',
        email: 'amanda.garcia@example.com',
        phone: '+1 (555) 999-0000',
        address: '789 Pine Rd, Nowhere, USA'
      },
      itemsList: [
        { name: 'Grilled Salmon', quantity: 1, price: 18.99 },
        { name: 'Ribeye Steak', quantity: 1, price: 24.99 },
        { name: 'Chocolate Cake', quantity: 1, price: 6.99 },
        { name: 'Red Wine', quantity: 1, price: 24.99 }
      ],
      paymentMethod: 'Credit Card',
      deliveryAddress: '789 Pine Rd, Nowhere, USA',
      notes: 'Medium rare steak'
    }
  ];

  // Filter orders based on active tab and search query
  const filteredOrders = ordersData.filter(order => {
    const matchesTab = activeTab === 'all' || order.status === activeTab;
    const matchesSearch = searchQuery === '' || 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getStatusColor = (status) => {
    const colors = {
      complete: 'bg-green-100 text-green-800',
      incomplete: 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusIcon = (status) => {
    const icons = {
      complete: <CheckCircle className="w-4 h-4" />,
      incomplete: <Clock className="w-4 h-4" />
    };
    return icons[status] || <Package className="w-4 h-4" />;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const tabs = [
    { id: 'all', label: 'All Orders', count: ordersData.length },
    { id: 'complete', label: 'Complete', count: ordersData.filter(o => o.status === 'complete').length },
    { id: 'incomplete', label: 'Incomplete', count: ordersData.filter(o => o.status === 'incomplete').length }
  ];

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
          <h1 className="text-2xl font-bold text-gray-900">Orders Management</h1>
          <p className="text-gray-600 mt-1">View and manage all customer orders</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 lg:mt-0">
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

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {tab.count}
                </span>
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Order ID</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Customer</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Items</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Amount</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Status</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-600">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <span className="font-medium text-gray-900">{order.id}</span>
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
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        <span className="mr-1">{getStatusIcon(order.status)}</span>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-600">
                        <div>{new Date(order.date).toLocaleDateString()}</div>
                        <div className="text-gray-400">{order.time}</div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 px-6 text-center">
                    <div className="text-gray-500">No orders found</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between p-6 border-t border-gray-200">
          <div className="text-sm text-gray-600 mb-4 lg:mb-0">
            Showing {filteredOrders.length} of {ordersData.length} orders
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
    </div>
  );
};

// Main Orders Component with Layout
const Orders = () => {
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
      <OrdersContent 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
    </div>
  );
};

export default Orders;