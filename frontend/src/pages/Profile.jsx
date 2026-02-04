import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';
import api from '../services/api';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalWorkouts: 0,
    completedWorkouts: 0,
    completionRate: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    const fetchStats = async () => {
      try {
        const res = await api.get('/workouts/report');
        setStats({
          totalWorkouts: res.data.totalWorkouts,
          completedWorkouts: res.data.completedWorkouts,
          completionRate: res.data.completionRate,
        });
      } catch (err) {
        toast.error('خطا در بارگذاری آمار');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [token]);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('با موفقیت خارج شدید');
    navigate('/login');
  };

  if (!user || loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-3xl font-bold text-indigo-300 mb-8 text-center drop-shadow-md">
        پروفایل کاربری
      </h2>

      <div className="bg-gray-900/40 border border-gray-700/60 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-700/80 to-purple-700/80 p-8 text-white relative">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gray-900/60 border-2 border-indigo-400 flex items-center justify-center text-4xl font-bold text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.4)] mb-4">
              {user?.username?.charAt(0).toUpperCase() || '?'}
            </div>
            <h3 className="text-2xl font-semibold">{user?.username || 'کاربر'}</h3>
            <p className="mt-1 text-indigo-200/80 text-sm">{user?.email || 'ایمیل نامشخص'}</p>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="p-6 rounded-xl text-center border border-gray-700 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/70 transition-colors">
              <p className="text-4xl font-bold text-indigo-400 mb-2">{stats.totalWorkouts}</p>
              <p className="text-gray-300 text-sm">کل برنامه‌ها</p>
            </div>
            <div className="p-6 rounded-xl text-center border border-gray-700 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/70 transition-colors">
              <p className="text-4xl font-bold text-green-400 mb-2">{stats.completedWorkouts}</p>
              <p className="text-gray-300 text-sm">انجام‌شده</p>
            </div>
            <div className="p-6 rounded-xl text-center border border-gray-700 bg-gray-800/50 backdrop-blur-sm hover:bg-gray-800/70 transition-colors">
              <p className="text-4xl font-bold text-purple-400 mb-2">{stats.completionRate}%</p>
              <p className="text-gray-300 text-sm">نرخ موفقیت</p>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-4 text-gray-300">
            <div className="flex justify-between py-3 border-b border-gray-700">
              <span className="font-medium text-gray-200">تاریخ عضویت:</span>
              <span>{new Date().toLocaleDateString('fa-IR')}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-gray-700">
              <span className="font-medium text-gray-200">ایمیل تأییدشده:</span>
              <span className="text-green-400">بله</span>
            </div>
          </div>

          <div className="mt-10">
            <button
              onClick={handleLogout}
              className="w-full bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white py-4 rounded-xl font-semibold text-lg transition-transform transform hover:scale-[1.02] shadow-lg shadow-red-900/40"
            >
              خروج از حساب
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-indigo-400 hover:text-indigo-300 underline-offset-4 hover:underline font-medium transition-colors"
        >
          بازگشت به داشبورد
        </button>
      </div>
    </div>
  );
};

export default Profile;
