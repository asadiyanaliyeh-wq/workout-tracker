// src/pages/WorkoutDetail.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

const WorkoutDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWorkout = async () => {
      try {
        const res = await api.get(`/workouts/${id}`);
        setWorkout(res.data);
      } catch (err) {
        setError('خطا در بارگذاری جزئیات برنامه');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchWorkout();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('آیا مطمئن هستید که می‌خواهید این برنامه را حذف کنید؟')) return;

    try {
      await api.delete(`/workouts/${id}`);
      toast('برنامه با موفقیت حذف شد');
      navigate('/dashboard');
    } catch (err) {
      toast('خطا در حذف برنامه');
      console.error(err);
    }
  };

  if (loading) return <div className="text-center py-20">در حال بارگذاری...</div>;
  if (error) return <div className="text-center py-20 text-red-600">{error}</div>;
  if (!workout) return <div className="text-center py-20">برنامه یافت نشد</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">{workout.title}</h2>
        <div className="space-x-4">
          <button
            onClick={() => navigate(`/workouts/edit/${id}`)} // بعداً صفحه ویرایش رو می‌سازیم
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            ویرایش
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            حذف
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <p className="text-gray-600 mb-2">
          تاریخ: {new Date(workout.date).toLocaleString('fa-IR')}
        </p>
        {workout.description && (
          <p className="mb-4 text-gray-700">{workout.description}</p>
        )}

        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-3">تمرین‌ها</h3>
          <div className="space-y-4">
            {workout.exercises.map((ex, idx) => (
              <div key={idx} className="border-b pb-4 last:border-b-0">
                <p className="font-medium">
                  {ex.exercise?.name || 'تمرین نامشخص'} ({ex.exercise?.muscleGroup})
                </p>
                <p className="text-sm text-gray-600">
                  {ex.sets} ست × {ex.reps} تکرار {ex.weight > 0 ? `با ${ex.weight} کیلو `: ''}
                </p>
                {ex.notes && <p className="text-sm italic text-gray-500 mt-1">یادداشت: {ex.notes}</p>}
              </div>
            ))}
          </div>
        </div>

        {workout.comments && (
          <div className="mt-8 pt-4 border-t">
            <h3 className="text-lg font-semibold mb-2">یادداشت کلی</h3>
            <p className="text-gray-700">{workout.comments}</p>
          </div>
        )}

        <div className="mt-6">
          <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
            workout.isCompleted ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            وضعیت: {workout.isCompleted ? 'انجام شده' : 'در انتظار انجام'}
          </span>
        </div>
      </div>

      <button
        onClick={() => navigate('/dashboard')}
        className="text-blue-600 hover:underline"
      >
        بازگشت به داشبورد
      </button>
    </div>
  );
};

export default WorkoutDetail;