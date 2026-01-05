
import React from 'react';
import { Home, BookOpen, Layout, Settings, LogOut, TrendingUp, Users, ShieldCheck, Database } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: 'student' | 'admin';
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, userRole, onLogout }) => {
  const commonItems = [
    { id: 'dashboard', icon: Layout, label: 'Bảng điều khiển' },
  ];

  const studentItems = [
    { id: 'courses', icon: BookOpen, label: 'Khóa học của tôi' },
    { id: 'explore', icon: TrendingUp, label: 'Khám phá' },
  ];

  const adminItems = [
    { id: 'manage-courses', icon: Database, label: 'Quản lý khóa học' },
    { id: 'manage-users', icon: ShieldCheck, label: 'Quản lý thành viên' },
  ];

  const bottomItems = [
    { id: 'settings', icon: Settings, label: 'Cài đặt' },
  ];

  const menuItems = [
    ...commonItems,
    ...(userRole === 'admin' ? adminItems : studentItems),
    ...bottomItems
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 bg-white border-r border-slate-200 hidden md:flex flex-col z-20 shadow-sm">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
          E
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            EduSphere
          </span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest -mt-1">
            {userRole === 'admin' ? 'Hệ thống Quản trị' : 'Nền tảng học tập'}
          </span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-indigo-50 text-indigo-600 font-bold border-r-4 border-indigo-600 rounded-r-none'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <item.icon size={20} className={activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 font-medium"
        >
          <LogOut size={20} />
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
