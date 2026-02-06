import React, { useState } from 'react';
import { Home, Plus, Trash2, ExternalLink, MapPin, Package, BarChart3, X } from 'lucide-react';

const OwnerDashboard = () => {
  const [properties, setProperties] = useState([
    { id: 1, name: "Luxury Villa", location: "Thrissur", price: "₹85L", status: "Live" },
    { id: 2, name: "Modern Apartment", location: "Kochi", price: "₹45L", status: "Draft" }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProperty, setNewProperty] = useState({ name: '', location: '', price: '', krosLink: '' });

  const addProperty = () => {
    setProperties([...properties, { ...newProperty, id: Date.now(), status: "Live" }]);
    setIsModalOpen(false);
    setNewProperty({ name: '', location: '', price: '', krosLink: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white p-6 hidden lg:block">
        <h1 className="text-xl font-bold italic text-indigo-400 mb-10">RealityLink AI</h1>
        <nav className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-indigo-600 rounded-lg cursor-pointer">
            <Home size={20} /> Dashboard
          </div>
          <div className="flex items-center gap-3 p-3 text-slate-400 hover:bg-slate-800 rounded-lg cursor-pointer">
            <Package size={20} /> My Listings
          </div>
          <div className="flex items-center gap-3 p-3 text-slate-400 hover:bg-slate-800 rounded-lg cursor-pointer">
            <BarChart3 size={20} /> Analytics
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 uppercase">Welcome, Nishanth</h2>
            <p className="text-slate-500">Manage your AR property portfolio</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition"
          >
            <Plus size={20} /> Add New Listing
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm font-medium">Active Listings</p>
            <h3 className="text-3xl font-bold text-slate-800">{properties.length}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm font-medium">Total Views</p>
            <h3 className="text-3xl font-bold text-slate-800">1,240</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <p className="text-slate-500 text-sm font-medium">Conversion Rate</p>
            <h3 className="text-3xl font-bold text-indigo-600">12%</h3>
          </div>
        </div>

        {/* Property List Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">Your Properties</h3>
          </div>
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-sm">
              <tr>
                <th className="p-4 font-semibold">Property</th>
                <th className="p-4 font-semibold">Location</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {properties.map((prop) => (
                <tr key={prop.id} className="hover:bg-slate-50 transition">
                  <td className="p-4 font-medium text-slate-800">{prop.name}</td>
                  <td className="p-4 text-slate-600 flex items-center gap-1"><MapPin size={14}/> {prop.location}</td>
                  <td className="p-4 text-slate-600 font-bold">{prop.price}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${prop.status === 'Live' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {prop.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-3">
                    <button className="text-indigo-600 hover:text-indigo-800"><ExternalLink size={18}/></button>
                    <button className="text-rose-500 hover:text-rose-700"><Trash2 size={18}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Adding New Property */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X /></button>
            <h3 className="text-xl font-bold text-slate-800 mb-6">List New AR Property</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">Property Name</label>
                <input 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" 
                  placeholder="e.g. Skyline Residency"
                  onChange={(e) => setNewProperty({...newProperty, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-1 block">Location</label>
                  <input 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                    placeholder="City"
                    onChange={(e) => setNewProperty({...newProperty, location: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-600 mb-1 block">Price</label>
                  <input 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                    placeholder="₹ Lakhs"
                    onChange={(e) => setNewProperty({...newProperty, price: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-600 mb-1 block">Kroscloud Viewer URL</label>
                <input 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-indigo-600" 
                  placeholder="Paste Kroscloud Link here"
                  onChange={(e) => setNewProperty({...newProperty, krosLink: e.target.value})}
                />
              </div>
              <button 
                onClick={addProperty}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold mt-4 hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
              >
                Launch Live Listing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OwnerDashboard;