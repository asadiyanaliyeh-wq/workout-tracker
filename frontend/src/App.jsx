// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Header from './components/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import NewWorkout from './pages/NewWorkout';
import WorkoutDetail from './pages/WorkoutDetail';
import EditWorkout from './pages/EditWorkout';
import Profile from './pages/Profile';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentUser } from './features/auth/authSlice';

function App() {
  const dispatch = useDispatch();
  const { token, user, isAuthenticated, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user && !loading) {
      console.log('Refresh تشخیص داده شد - درخواست کاربر فعلی ارسال می‌شود');
      dispatch(getCurrentUser());
    }
  }, [dispatch, token, user, loading]);

  if (loading && token) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
        <p className="ml-4 text-xl text-gray-700">در حال بارگذاری اطلاعات کاربر...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="">
        <Header />

        <main className="container mx-auto p-6">
          <Routes>
        
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/workouts/new" element={<NewWorkout />} />
              <Route path="/workouts/:id" element={<WorkoutDetail />} />
              <Route path="/workouts/edit/:id" element={<EditWorkout />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route path="*" element={
              <h2 className="text-3xl font-bold text-center mt-20 text-red-600">
                صفحه یافت نشد (404)
              </h2>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;