import React, { useState } from 'react';
import { mockCurrentUser, mockHRUser, mockAdminUser } from '../../mock/mockData';
import { Users, Search, ToggleLeft, ToggleRight, Shield } from 'lucide-react';

export const AdminUserManager: React.FC = () => {
  const [usersList, setUsersList] = useState([
    mockCurrentUser,
    mockHRUser,
    mockAdminUser,
    {
      id: 4,
      email: 'rohan.v@gmail.com',
      role: 'USER' as const,
      status: 'APPROVED' as const,
      is_active: true,
      full_name: 'Rohan Verma'
    },
    {
      id: 5,
      email: 'ananya.roy@outlook.com',
      role: 'USER' as const,
      status: 'APPROVED' as const,
      is_active: true,
      full_name: 'Ananya Roy'
    }
  ]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const toggleUserActive = (id: number) => {
    setUsersList(
      usersList.map((u) => (u.id === id ? { ...u, is_active: !u.is_active } : u))
    );
  };

  const filteredUsers = usersList.filter(
    (u) =>
      u.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-2">
        <span className="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
          User Administration
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-jakarta mt-1">
          User Account Governance
        </h1>
        <p className="text-xs text-slate-500">
          Search registered platform accounts, view user roles, and toggle account activation status.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="relative w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search user email or name..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-rose-600"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase text-[10px] text-slate-500 tracking-wider">
              <tr>
                <th className="p-4">User Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Account Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-bold text-slate-900">{u.full_name || 'User'}</td>
                  <td className="p-4 text-slate-600">{u.email}</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        u.role === 'USER'
                          ? 'bg-indigo-100 text-indigo-800'
                          : u.role === 'HR'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-emerald-700">{u.status}</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => toggleUserActive(u.id)}
                      className="p-1 text-slate-500 hover:text-rose-600 transition-colors"
                      title="Toggle Active Status"
                    >
                      {u.is_active ? (
                        <ToggleRight className="w-6 h-6 text-emerald-600" />
                      ) : (
                        <ToggleLeft className="w-6 h-6 text-slate-400" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
