const Workout = require('../models/Workout');
const Exercise = require('../models/Exercise');

exports.createWorkout = async (req, res) => {
  try {
    const { title, description, date, exercises, comments } = req.body;

    if (!exercises || !Array.isArray(exercises) || exercises.length === 0) {
      return res.status(400).json({ message: 'حداقل یک تمرین باید اضافه شود' });
    }

    for (const ex of exercises) {
      const exerciseExists = await Exercise.findById(ex.exercise);
      if (!exerciseExists) {
        return res.status(400).json({ message:' تمرین با ID ${ex.exercise} یافت نشد '});
      }
    }

    const workout = new Workout({
      user: req.user.id,
      title,
      description,
      date: date || Date.now(),
      exercises,
      comments
    });

    await workout.save();

    res.status(201).json({
      message: 'تمرین جدید ساخته شد',
      workout
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'خطای سرور' });
  }
};

exports.getMyWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user.id })
      .sort({ date: -1 }) 
      .populate('exercises.exercise', 'name category muscleGroup');

    res.json(workouts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'خطای سرور' });
  }
};


exports.getWorkoutById = async (req, res) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user.id
    }).populate('exercises.exercise', 'name category muscleGroup description');

    if (!workout) {
      return res.status(404).json({ message: 'تمرین یافت نشد یا متعلق به شما نیست' });
    }

    res.json(workout);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'خطای سرور' });
  }
};

exports.updateWorkout = async (req, res) => {
  try {
    const { title, description, date, exercises, comments, isCompleted } = req.body;

    let workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!workout) {
      return res.status(404).json({ message: 'تمرین یافت نشد یا متعلق به شما نیست' });
    }

    if (exercises && Array.isArray(exercises)) {
      for (const ex of exercises) {
        const exists = await Exercise.findById(ex.exercise);
        if (!exists) return res.status(400).json({ message: 'تمرین ${ex.exercise} وجود ندارد '});
      }
      workout.exercises = exercises;
    }

    if (title) workout.title = title;
    if (description !== undefined) workout.description = description;
    if (date) workout.date = new Date(date);
    if (comments !== undefined) workout.comments = comments;

    if (isCompleted !== undefined) {
      workout.isCompleted = isCompleted;
      if (isCompleted && !workout.completedAt) {
        workout.completedAt = new Date();
      } else if (!isCompleted) {
        workout.completedAt = null;
      }
    }

    await workout.save();

    await workout.populate('exercises.exercise', 'name category muscleGroup');

    res.json({
      message: 'تمرین بروزرسانی شد',
      workout
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'خطای سرور' });
  }
};

exports.deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!workout) {
      return res.status(404).json({ message: 'تمرین یافت نشد یا متعلق به شما نیست' });
    }

    res.json({ message: 'تمرین با موفقیت حذف شد' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'خطای سرور' });
  }
};
exports.getProgressReport = async (req, res) => {
  try {
    const userId = req.user.id;

    const totalWorkouts = await Workout.countDocuments({ user: userId });

    const completedWorkouts = await Workout.countDocuments({
      user: userId,
      isCompleted: true
    });

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const thisMonthWorkouts = await Workout.countDocuments({
      user: userId,
      date: { $gte: startOfMonth }
    });

   

    let totalWeightLifted = 0;
    const workouts = await Workout.find({ user: userId });
    workouts.forEach(w => {
      w.exercises.forEach(ex => {
        totalWeightLifted += (ex.weight || 0) * (ex.sets || 0) * (ex.reps || 0);
      });
    });

    res.json({
      totalWorkouts,
      completedWorkouts,
      completionRate: totalWorkouts > 0 ? Math.round((completedWorkouts / totalWorkouts) * 100) : 0,
      workoutsThisMonth: thisMonthWorkouts,
      totalWeightLifted: Math.round(totalWeightLifted / 1000) + ' تن', 
      message: 'گزارش پیشرفت شما'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'خطای سرور در گزارش' });
  }
};