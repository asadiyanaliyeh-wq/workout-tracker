import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FaPlus, FaEdit, FaTrash, FaCheckCircle } from 'react-icons/fa';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await api.get('/workouts');
        setWorkouts(response.data);
      } catch (err) {
        console.error(err);
        setError('خطا در بارگذاری برنامه‌ها');
        toast.error('خطا در بارگذاری برنامه‌ها');
      } finally {
        setLoading(false);
      }
    };
    fetchWorkouts();
  }, []);

  const toggleCompleted = async (id, newStatus) => {
    try {
      await api.put(`/workouts/${id}`, { isCompleted: newStatus });
      setWorkouts(prev =>
        prev.map(w => w._id === id ? { ...w, isCompleted: newStatus } : w)
      );
      toast.success(newStatus ? 'برنامه انجام شد!' : 'انجام لغو شد');
    } catch (err) {
      toast.error('خطا در بروزرسانی وضعیت');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('مطمئنی این برنامه حذف بشه؟')) return;
    try {
      await api.delete(`/workouts/${id}`);
      setWorkouts(prev => prev.filter(w => w._id !== id));
      toast.success('برنامه حذف شد');
    } catch (err) {
      toast.error('خطا در حذف');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-950 text-gray-100 pt-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          خوش آمدی، {user?.username || 'ورزشکار'}!
        </h2>
        <p className="text-gray-400 mt-3 text-lg">
          برنامه‌های تمرینی‌ات اینجاست – شروع کنیم؟
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center md:justify-end mb-10">
          <button
            onClick={() => navigate('/workouts/new')}
            className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            <FaPlus className="text-xl" />
            برنامه جدید بساز
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-500 border-b-transparent"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-400 text-xl font-medium bg-red-950/30 rounded-2xl p-8 border border-red-800/50">
            {error}
          </div>
        ) : workouts.length === 0 ? (
          <div className="text-center py-24 bg-gray-900/40 rounded-3xl border border-gray-700/50 backdrop-blur-sm">
            <p className="text-3xl text-gray-300 font-medium mb-6">
              هنوز برنامه‌ای نداری!
            </p>
            <p className="text-gray-400 mb-10 text-lg">
              از دکمه بالا اولین برنامه‌ات رو بساز
            </p>
            <button
              onClick={() => navigate('/workouts/new')}
              className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-bold py-5 px-12 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 text-lg"
>
              شروع کن
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workouts.map((workout) => (
              <div
                key={workout._id}
                onClick={() => navigate(`/workouts/${workout._id}`)}
                className="bg-gray-900/70 backdrop-blur-md border border-gray-700/50 rounded-2xl p-7 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-5">
                  <h4 className="font-bold text-xl text-white group-hover:text-blue-300 transition-colors line-clamp-2">
                    {workout.title}
                  </h4>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-4 py-1.5 rounded-full text-xs font-medium ${
                        workout.isCompleted
                          ? 'bg-green-600/30 text-green-300 border border-green-500/30'
                          : 'bg-orange-600/30 text-orange-300 border border-orange-500/30'
                      }`}
                    >
                      {workout.isCompleted ? 'انجام‌شده' : 'در برنامه'}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCompleted(workout._id, !workout.isCompleted);
                      }}
                      className={`p-2.5 rounded-full transition-all ${
                        workout.isCompleted
                          ? 'bg-green-600/40 text-green-300 hover:bg-green-500/60'
                          : 'bg-gray-700/60 text-gray-300 hover:bg-gray-600/80'
                      }`}
                      title={workout.isCompleted ? 'لغو انجام' : 'علامت انجام'}
                    >
                      {workout.isCompleted ? <FaCheckCircle /> : <FaCheckCircle className="opacity-40" />}
                    </button>
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-4">
                  {new Date(workout.date).toLocaleDateString('fa-IR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>

                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl font-bold text-blue-400">
                    {workout.exercises.length}
                  </span>
                  <span className="text-gray-400">تمرین</span>
                </div>

                {workout.description && (
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {workout.description}
                  </p>
                )}

                {workout.comments && (
                  <p className="text-gray-400 text-sm italic line-clamp-2 border-t border-gray-700/50 pt-3 mt-3">
                    یادداشت: {workout.comments}
                  </p>
                )}

                <div className="flex gap-4 mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/workouts/edit/${workout._id}`);
                    }}
                    className="flex-1 bg-gradient-to-r from-yellow-600/70 to-amber-600/70 hover:from-yellow-600 hover:to-amber-600 text-white py-3 rounded-xl text-sm font-medium transition-all"
                  >
ویرایش
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(workout._id);
                    }}
                    className="flex-1 bg-gradient-to-r from-red-700/70 to-rose-700/70 hover:from-red-700 hover:to-rose-700 text-white py-3 rounded-xl text-sm font-medium transition-all"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;