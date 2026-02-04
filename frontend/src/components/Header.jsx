import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { FaUserCircle, FaSignOutAlt, FaDumbbell } from 'react-icons/fa'; // آیکون اضافه کردیم

const Header = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700/50 shadow-2xl backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-5">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="text-4xl text-blue-500 group-hover:text-blue-400 transition-colors">
              <FaDumbbell />
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 group-hover:from-blue-300 group-hover:to-indigo-300 transition-all duration-300">
              Workout Tracker
            </h1>
          </Link>

          <div className="flex items-center gap-6 md:gap-10">
            {isAuthenticated ? (
              <div className="flex items-center gap-6">
                {/*  */}
                <Link
                  to="/profile"
                  className="flex items-center gap-3 group hover:scale-105 transition-transform"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {user?.username?.charAt(0).toUpperCase() || '?'}
                  </div>
                  <span className="hidden md:inline text-gray-200 font-medium group-hover:text-white transition-colors">
                    {user?.username || 'کاربر'}
                  </span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-600/80 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  <FaSignOutAlt />
                  خروج
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-5">
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-white font-medium transition-colors px-4 py-2 rounded-lg hover:bg-white/10"
                >
                  ورود
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold px-7 py-3 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  ثبت‌نام رایگان
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;