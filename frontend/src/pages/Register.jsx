// src/pages/Register.jsx
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../features/auth/authSlice';
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import toast from 'react-hot-toast';
import Input from '../components/Input';
import Button from '../components/Button';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated } = useSelector((state) => state.auth);

  if (isAuthenticated) {
    navigate('/dashboard');
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error('رمز عبور باید حداقل ۶ کاراکتر باشد');
      return;
    }

    dispatch(register({ username, email, password }))
      .unwrap()
      .then(() => {
        toast.success('ثبت‌نام موفق! حالا وارد شوید');
        navigate('/login');
      })
      .catch((err) => {
        toast.error(err || 'خطا در ثبت‌نام');
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-950">
      <div className="w-full max-w-md">
        <div className="bg-gray-900/70 backdrop-blur-xl border border-gray-700/50 rounded-3xl shadow-2xl shadow-black/50 p-10 animate-fade-in">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              ثبت‌نام جدید
            </h2>
            <p className="text-gray-400 mt-3">یک حساب بسازید و شروع کنید</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <Input
                label="نام کاربری"
                value={username}
                onChange={(e) => setUsername(e.target.value.trim())}
                placeholder="نام کاربری (حداقل ۳ کاراکتر)"
                required
                icon={<FaUser className="text-gray-400" />}
              />
            </div>

            <div className="relative">
              <Input
                label="ایمیل"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value.trim())}
                placeholder="example@email.com"
                required
                icon={<FaEnvelope className="text-gray-400" />}
              />
            </div>

            <div className="relative">
              <Input
                label="رمز عبور"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="حداقل ۶ کاراکتر"
                required
                icon={<FaLock className="text-gray-400" />}
              />
            </div>

            {error && (
              <p className="text-red-400 text-center font-medium">{error}</p>
            )}

            <Button
              type="submit"
              disabled={loading}
              loading={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]"
            >
              ثبت‌نام
            </Button>
          </form>

          <p className="mt-8 text-center text-gray-400">
            حساب دارید؟{' '}
            <Link
              to="/login"
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              وارد شوید
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;