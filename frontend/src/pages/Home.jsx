// src/pages/Home.jsx
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight animate-fade-in">
            برنامه تمرینی خودت رو <span className="text-blue-400">هوشمندانه</span> بساز
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
            پیگیری پیشرفت، ساخت برنامه‌های شخصی، گزارش عملکرد و انگیزه روزانه – همه در یک جا
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/register"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-10 rounded-xl text-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              شروع رایگان
            </Link>
            <Link
              to="/login"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-bold py-5 px-10 rounded-xl text-xl transition-all duration-300"
            >
              ورود به حساب
            </Link>
          </div>

          <p className="mt-8 text-gray-400 text-lg">
         همین حالا رایگان ثبت‌نام کن
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-800/50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div className="text-5xl mb-6">🏋️‍♂️</div>
            <h3 className="text-2xl font-bold mb-4">برنامه‌سازی آسان</h3>
            <p className="text-gray-400">
              از بین صدها تمرین آماده انتخاب کن، ست و تکرار و وزن وارد کن و برنامه‌ات رو ذخیره کن.
            </p>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div className="text-5xl mb-6">📈</div>
            <h3 className="text-2xl font-bold mb-4">پیگیری پیشرفت</h3>
            <p className="text-gray-400">
              ببین چقدر پیشرفت کردی، درصد تکمیل برنامه‌ها، مجموع وزن جابه‌جا شده و گزارش ماهانه.
            </p>
          </div>

          <div className="bg-gray-900/80 backdrop-blur-lg p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div className="text-5xl mb-6">✅</div>
            <h3 className="text-2xl font-bold mb-4">انجام و تیک زدن</h3>
            <p className="text-gray-400">
              هر جلسه رو تیک بزن، یادداشت اضافه کن و ببین چقدر به هدفت نزدیک شدی.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-center">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            هزاران ورزشکار همین حالا با ما تمرین می‌کنن
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <p className="text-6xl font-extrabold text-white">+۵۰۰</p>
<p className="text-xl text-gray-300 mt-4">برنامه تمرینی ساخته‌شده</p>
            </div>
            <div>
              <p className="text-6xl font-extrabold text-white">+۱۲۰۰</p>
              <p className="text-xl text-gray-300 mt-4">جلسه تمرینی ثبت‌شده</p>
            </div>
            <div>
              <p className="text-6xl font-extrabold text-white">۹۲٪</p>
              <p className="text-xl text-gray-300 mt-4">نرخ رضایت کاربران</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-900 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          آماده‌ای که پیشرفتت رو شروع کنی؟
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
          همین حالا رایگان ثبت‌نام کن و اولین برنامه تمرینی خودت رو بساز.
        </p>
        <Link
          to="/register"
          className="inline-block bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-6 px-16 rounded-full text-2xl shadow-2xl transform hover:scale-105 transition-all duration-300"
        >
          شروع رایگان
        </Link>
      </section>

      <footer className="bg-black py-12 text-center text-gray-500">
        <p>Workout Tracker © {new Date().getFullYear()} – ساخته‌شده توسط عالیه اسدیان </p>
      </footer>
    </div>
  );
};

export default Home;