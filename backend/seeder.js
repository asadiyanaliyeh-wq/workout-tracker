// backend/seeder.js
require('dotenv').config();
const mongoose = require('mongoose');
const Exercise = require('./models/Exercise');

const exercisesData = [
  {
    name: "پرس سینه هالتر",
    description: "تمرین اصلی برای عضلات سینه، شانه و پشت بازو",
    category: "قدرتی",
    muscleGroup: "سینه"
  },
  {
    name: "اسکوات هالتر",
    description: "بهترین حرکت برای پایین‌تنه و قدرت کلی بدن",
    category: "قدرتی",
    muscleGroup: "پا"
  },
  {
    name: "ددلیفت",
    description: "حرکت ترکیبی برای پشت، همسترینگ و کمر",
    category: "قدرتی",
    muscleGroup: "پشت"
  },
  {
    name: "بارفیکس",
    description: "بهترین حرکت برای پشت و بازوها (pull-up)",
    category: "قدرتی",
    muscleGroup: "پشت"
  },
  {
    name: "پرس سرشانه هالتر",
    description: "تمرین اصلی برای شانه‌ها",
    category: "قدرتی",
    muscleGroup: "شانه"
  },
  {
    name: "جلو بازو هالتر",
    description: "تمرکز روی عضله دوسر بازو",
    category: "قدرتی",
    muscleGroup: "بازو"
  },
  {
    name: "پشت بازو سیم‌کش",
    description: "تمرین ایزوله برای سه‌سر بازو",
    category: "قدرتی",
    muscleGroup: "بازو"
  },
  {
    name: "کرانچ",
    description: "تمرین اصلی برای عضلات شکم",
    category: "قدرتی",
    muscleGroup: "شکم"
  },
  {
    name: "پلانک",
    description: "تمرین ایزومتریک برای هسته بدن",
    category: "تعادلی",
    muscleGroup: "کامل بدن"
  },
  {
    name: "دو روی تردمیل",
    description: "کاردیو کلاسیک برای استقامت قلبی-عروقی",
    category: "کاردیو",
    muscleGroup: "کامل بدن"
  },
  {
    name: "دوچرخه ثابت",
    description: "کاردیو با فشار کمتر روی مفاصل",
    category: "کاردیو",
    muscleGroup: "پا"
  },
  {
    name: "یوجای",
    description: "تمرین انعطاف‌پذیری و تعادل",
    category: "انعطاف‌پذیری",
    muscleGroup: "کامل بدن"
  },
  {
    name: "لانج پیاده‌روی",
    description: "حرکت عالی برای پاها و باسن",
    category: "قدرتی",
    muscleGroup: "پا"
  },
  {
    name: "زیربغل سیم‌کش از جلو",
    description: "تمرین پشت با تمرکز روی لت‌ها",
    category: "قدرتی",
    muscleGroup: "پشت"
  },
  {
    name: "فیس‌پول",
    description: "تقویت عضلات پشت شانه و روتاتور کاف",
    category: "قدرتی",
    muscleGroup: "شانه"
  }
];

const seedExercises = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('اتصال به دیتابیس برقرار شد');

 

    const count = await Exercise.countDocuments({ createdBy: null });
    if (count > 0) {
      console.log('در حال حاضر ${count} تمرین پیش‌فرض وجود دارد.');
      console.log('اگر می‌خواهید دوباره اضافه شود، deleteMany را از حالت کامنت خارج کنید.');
    } else {
      await Exercise.insertMany(exercisesData);
      console.log('موفقیت: ${exercisesData.length} تمرین پیش‌فرض اضافه شد');
    }

    process.exit(0);
  } catch (err) {
    console.error('خطا در seeder:', err.message);
    process.exit(1);
  }
};

seedExercises();