// src/pages/NewWorkout.jsx
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FaDumbbell, FaCalendarAlt, FaAlignLeft, FaPlus, FaTrash } from 'react-icons/fa';
import Input from '../components/Input';
import Button from '../components/Button';

const NewWorkout = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 16));
  const [exercises, setExercises] = useState([{ exercise: '', sets: 3, reps: 10, weight: 0, notes: '' }]);
  const [availableExercises, setAvailableExercises] = useState([]);
  const [loadingExercises, setLoadingExercises] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const res = await api.get('/exercises');
        setAvailableExercises(res.data);
      } catch (err) {
        setError('خطا در بارگذاری لیست تمرین‌ها');
        toast.error('خطا در بارگذاری تمرین‌ها');
      } finally {
        setLoadingExercises(false);
      }
    };
    fetchExercises();
  }, []);

  const addExerciseRow = () => {
    setExercises([...exercises, { exercise: '', sets: 3, reps: 10, weight: 0, notes: '' }]);
  };

  const removeExerciseRow = (index) => {
    if (exercises.length === 1) return;
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const updateExerciseField = (index, field, value) => {
    const newExercises = [...exercises];
    newExercises[index][field] = value;
    setExercises(newExercises);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitLoading(true);

    if (!title.trim()) {
      setError('عنوان برنامه الزامی است');
      setSubmitLoading(false);
      return;
    }

    const hasValidExercise = exercises.some(ex => ex.exercise);
    if (!hasValidExercise) {
      setError('حداقل یک تمرین انتخاب کنید');
      setSubmitLoading(false);
      return;
    }

    const payload = {
      title,
      description,
      date,
      exercises: exercises.map(ex => ({
        exercise: ex.exercise,
        sets: Number(ex.sets),
        reps: Number(ex.reps),
        weight: Number(ex.weight),
        notes: ex.notes.trim()
      })),
      comments: ''
    };

    try {
      await api.post('/workouts', payload);
      toast.success('برنامه تمرینی با موفقیت ذخیره شد!');
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'خطا در ذخیره برنامه';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-950 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gray-900/70 backdrop-blur-xl border border-gray-700/50 rounded-3xl shadow-2xl shadow-black/60 p-8 md:p-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            ساخت برنامه تمرینی جدید
          </h2>

          {error && (
            <div className="bg-red-900/40 border border-red-700/50 text-red-300 px-6 py-4 rounded-xl mb-8 text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Input
                label="عنوان برنامه"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: تمرین فول‌بادی - چهارشنبه"
                required
                icon={<FaDumbbell className="text-blue-400" />}
              />

              <Input
                label="تاریخ و ساعت"
                type="datetime-local"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                icon={<FaCalendarAlt className="text-indigo-400" />}
              />
            </div>

            <Input
              label="توضیحات (اختیاری)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="هدف این جلسه چیه؟ تمرکز روی قدرت، حجم یا استقامت؟"
              icon={<FaAlignLeft className="text-gray-400" />}
            />

            <div className="border-t border-gray-700/50 pt-10">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-100">تمرین‌های برنامه</h3>
                <button
                  type="button"
                  onClick={addExerciseRow}
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                >
                  <FaPlus />
                  اضافه کردن تمرین
                </button>
              </div>

              {loadingExercises ? (
                <div className="text-center py-12 text-gray-400">
                  در حال بارگذاری لیست تمرین‌ها...
                </div>
              ) : availableExercises.length === 0 ? (
                <div className="text-center py-12 text-red-400 bg-red-950/30 rounded-xl border border-red-800/50">
                  هیچ تمرینی در سیستم وجود ندارد
                </div>
              ) : (
                <div className="space-y-6">
                  {exercises.map((ex, index) => (
                    <div
                      key={index}
                      className="bg-gray-800/60 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-300"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
                        <div className="lg:col-span-2 relative">
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            تمرین
                          </label>
                          <select
                            value={ex.exercise}
                            onChange={(e) => updateExerciseField(index, 'exercise', e.target.value)}
                            className="w-full px-4 py-3 bg-gray-800/70 border border-gray-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            required
                          >
                            <option value="">انتخاب کنید...</option>
                            {availableExercises.map((opt) => (
                              <option key={opt._id} value={opt._id}>
                                {opt.name} ({opt.category} - {opt.muscleGroup})
                              </option>
                            ))}
                          </select>
                        </div>

                        <Input
                          label="ست"
                          type="number"
                          value={ex.sets}
                          onChange={(e) => updateExerciseField(index, 'sets', e.target.value)}
                          min="1"
                          required
                        />
                        <Input
                          label="تکرار"
                          type="number"
                          value={ex.reps}
                          onChange={(e) => updateExerciseField(index, 'reps', e.target.value)}
                          min="1"
                          required
                        />

                        <Input
                          label="وزن (kg)"
                          type="number"
                          value={ex.weight}
                          onChange={(e) => updateExerciseField(index, 'weight', e.target.value)}
                          min="0"
                          step="0.5"
                        />
                      </div>

                      <Input
                        label="یادداشت برای این تمرین"
                        value={ex.notes}
                        onChange={(e) => updateExerciseField(index, 'notes', e.target.value)}
                        placeholder="مثال: آخرین ست سنگین‌تر / با کمک انجام شد"
                      />

                      {exercises.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeExerciseRow(index)}
                          className="mt-4 text-red-400 hover:text-red-300 flex items-center gap-2 text-sm font-medium transition-colors"
                        >
                          <FaTrash />
                          حذف این تمرین
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-4">
              <Button
                type="submit"
                loading={submitLoading}
                disabled={submitLoading || loadingExercises}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
              >
                ذخیره برنامه
              </Button>

              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-gray-200 font-bold py-4 rounded-xl transition-all duration-300"
              >
                لغو
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewWorkout;