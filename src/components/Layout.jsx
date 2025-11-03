import React from 'react';
import Sidebar from './components/Sidebar';

const Layout = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 p-6 overflow-auto">
        {/* Your main content goes here */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-bold text-gray-900">Welcome to Dashboard</h1>
          <p className="text-gray-600 mt-2">Your main content area</p>
        </div>
      </main>
    </div>
  );
};

export default Layout;