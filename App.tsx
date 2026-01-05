
import React, { useState, useEffect } from 'react';
import { 
  Search, Bell, User as UserIcon, Layout, BookOpen, TrendingUp, Users, Settings, 
  PlayCircle, Clock, CheckCircle2, ChevronRight, BarChart3, Star, Sparkles, Home,
  Plus, MoreVertical, Trash2, Edit, CreditCard, DollarSign
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Sidebar from './components/Sidebar';
import CourseCard from './components/CourseCard';
import AITutor from './components/AITutor';
import { MOCK_COURSES, CATEGORIES } from './constants';
import { Course, Lesson, User } from './types';
import { gemini } from './services/geminiService';

const progressData = [
  { name: 'T2', hours: 2.5, revenue: 1200 },
  { name: 'T3', hours: 3.2, revenue: 1500 },
  { name: 'T4', hours: 1.8, revenue: 1100 },
  { name: 'T5', hours: 4.5, revenue: 2300 },
  { name: 'T6', hours: 3.8, revenue: 1900 },
  { name: 'T7', hours: 5.2, revenue: 2800 },
  { name: 'CN', hours: 2.0, revenue: 1400 },
];

// Move ShieldCheckIcon outside the component to avoid declaration order issues
const ShieldCheckIcon = ({ size }: { size: number }) => (
  <div className="relative">
    <CheckCircle2 size={size} />
    <div className="absolute -top-1 -right-1 bg-white rounded-full">
      <Settings size={10} className="text-indigo-600" />
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [summary, setSummary] = useState<string | null>(null);

  useEffect(() => {
    if (activeLesson) {
      setSummary(null);
      gemini.summarizeLesson(activeLesson.content).then(res => setSummary(res || null));
    }
  }, [activeLesson]);

  const handleLogin = (role: 'admin' | 'student') => {
    const user: User = {
      id: role === 'admin' ? 'admin-1' : 'student-1',
      name: role === 'admin' ? 'Quản trị viên' : 'Minh Hoàng',
      email: role === 'admin' ? 'admin@edusphere.com' : 'student@gmail.com',
      avatar: role === 'admin' ? 'https://picsum.photos/seed/admin/100/100' : 'https://picsum.photos/seed/user/100/100',
      role: role,
      enrolledCourses: role === 'student' ? ['1', '2'] : []
    };
    setCurrentUser(user);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedCourse(null);
    setActiveLesson(null);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 border border-slate-100 text-center">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6 shadow-xl shadow-indigo-200">
            E
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Chào mừng đến với EduSphere</h1>
          <p className="text-slate-500 mb-8">Hệ thống quản lý học tập thông minh tích hợp AI</p>
          
          <div className="space-y-4">
            <button 
              onClick={() => handleLogin('student')}
              className="w-full py-4 bg-white border-2 border-slate-200 rounded-2xl font-bold text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center justify-center gap-3"
            >
              <UserIcon size={20} />
              Đăng nhập với vai trò Học viên
            </button>
            <button 
              onClick={() => handleLogin('admin')}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-3"
            >
              <ShieldCheckIcon size={20} />
              Đăng nhập với vai trò Admin
            </button>
          </div>
          
          <p className="mt-8 text-xs text-slate-400">
            Đây là phiên bản Demo phục vụ mục đích kiểm thử tính năng phân quyền.
          </p>
        </div>
      </div>
    );
  }

  const renderAdminDashboard = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-500">Doanh thu tháng</h3>
            <DollarSign size={20} className="text-green-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-1">$15,240</p>
          <p className="text-xs text-green-500 font-bold">+12.5% so với tháng trước</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-500">Tổng học viên</h3>
            <Users size={20} className="text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-1">12,840</p>
          <p className="text-xs text-slate-400">Tăng 450 học viên mới</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-500">Khóa học đang mở</h3>
            <BookOpen size={20} className="text-indigo-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-1">48</p>
          <p className="text-xs text-slate-400">3 khóa học mới chờ duyệt</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-500">Tỉ lệ hoàn thành</h3>
            <BarChart3 size={20} className="text-orange-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-1">68.2%</p>
          <p className="text-xs text-slate-400">Mục tiêu quý này: 75%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Tăng trưởng doanh thu</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Học viên mới gần đây</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-2xl transition-all">
                <div className="flex items-center gap-3">
                  <img src={`https://picsum.photos/seed/stu${i}/100/100`} className="w-10 h-10 rounded-xl" />
                  <div>
                    <p className="text-sm font-bold text-slate-800">Học viên #{1000 + i}</p>
                    <p className="text-xs text-slate-400">Đã đăng ký 2 phút trước</p>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-indigo-600"><MoreVertical size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-3xl p-6 text-white shadow-xl shadow-indigo-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold opacity-90">Thời gian học tập</h3>
            <Clock size={20} className="opacity-80" />
          </div>
          <p className="text-3xl font-bold mb-1">24.5 Giờ</p>
          <p className="text-xs opacity-70">+15% so với tuần trước</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-500">Khóa học hoàn thành</h3>
            <CheckCircle2 size={20} className="text-green-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-1">8</p>
          <p className="text-xs text-slate-400">Trên tổng số 12 khóa học</p>
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-500">Điểm uy tín (XP)</h3>
            <TrendingUp size={20} className="text-indigo-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 mb-1">1,450</p>
          <p className="text-xs text-slate-400">Top 5% học viên tích cực</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">Hoạt động trong tuần</h2>
            <BarChart3 size={20} className="text-slate-400" />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Area type="monotone" dataKey="hours" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">Khóa học đang học</h2>
            <button className="text-indigo-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              Xem tất cả <ChevronRight size={16} />
            </button>
          </div>
          <div className="space-y-6">
            {MOCK_COURSES.slice(0, 3).map(course => (
              <div key={course.id} className="flex items-center gap-4 group cursor-pointer" onClick={() => { setSelectedCourse(course); setActiveTab('learning'); }}>
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img src={course.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800 line-clamp-1">{course.title}</h4>
                  <p className="text-xs text-slate-500 mb-2">{course.instructor}</p>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full" style={{width: `${course.progress}%`}} />
                  </div>
                </div>
                <div className="text-sm font-bold text-slate-700">{course.progress}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderManageCourses = () => (
    <div className="animate-in fade-in duration-700 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Quản lý Khóa học</h2>
          <p className="text-slate-500">Thêm, sửa, xóa và kiểm soát nội dung học tập</p>
        </div>
        <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all">
          <Plus size={20} />
          Tạo khóa học mới
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Khóa học</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Giảng viên</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Học viên</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Trạng thái</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_COURSES.map(course => (
              <tr key={course.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={course.thumbnail} className="w-10 h-10 rounded-lg object-cover" />
                    <span className="font-bold text-slate-800">{course.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{course.instructor}</td>
                <td className="px-6 py-4 text-slate-600">{course.studentsCount.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-bold uppercase">Công khai</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"><Edit size={16} /></button>
                    <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userRole={currentUser.role} 
        onLogout={handleLogout} 
      />
      
      <main className="md:ml-64 p-4 md:p-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-white/60 backdrop-blur-md p-4 rounded-3xl border border-white sticky top-4 z-10 shadow-sm">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Tìm kiếm nội dung..."
              className="w-full bg-slate-100/50 border-none rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-px bg-slate-200"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">{currentUser.name}</p>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                  {currentUser.role === 'admin' ? 'Hệ thống Admin' : 'Học viên Pro'}
                </p>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold border-2 border-indigo-200 shadow-sm overflow-hidden">
                <img src={currentUser.avatar} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto pb-20">
          {activeTab === 'dashboard' && (currentUser.role === 'admin' ? renderAdminDashboard() : renderDashboard())}
          {activeTab === 'manage-courses' && renderManageCourses()}
          {activeTab === 'explore' && (
            <div className="space-y-8">
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_COURSES.map(course => (
                  <CourseCard key={course.id} course={course} onClick={(c) => { setSelectedCourse(c); setActiveTab('course-detail'); }} />
                ))}
              </div>
            </div>
          )}
          {activeTab === 'course-detail' && (
            <div className="animate-in fade-in duration-500">
               {/* Detail view implementation as before */}
               <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                  <h2 className="text-2xl font-bold mb-4">{selectedCourse?.title}</h2>
                  <p className="text-slate-600 mb-6">{selectedCourse?.description}</p>
                  <button onClick={() => setActiveTab('learning')} className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold">Bắt đầu học</button>
               </div>
            </div>
          )}
          {activeTab === 'learning' && (
             <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
               <div className="xl:col-span-3">
                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 mb-6">
                    <h2 className="text-2xl font-bold mb-4">{activeLesson?.title || selectedCourse?.lessons[0].title}</h2>
                    <div className="prose max-w-none text-slate-600">
                      {activeLesson?.content || selectedCourse?.lessons[0].content}
                    </div>
                 </div>
               </div>
               <div className="xl:col-span-1">
                 <AITutor lessonTitle={activeLesson?.title || ""} lessonContent={activeLesson?.content || ""} />
               </div>
             </div>
          )}
          {activeTab === 'courses' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_COURSES.map(course => (
                <CourseCard key={course.id} course={course} onClick={(c) => { setSelectedCourse(c); setActiveTab('learning'); }} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
