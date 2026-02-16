const User = require('../models/User');

// @desc    Get user profile
// @route   GET /api/users/profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      
      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();
      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user skills
// @route   PUT /api/users/skills
const updateSkills = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.skills = req.body.skills || user.skills;
      await user.save();
      res.json({ skills: user.skills });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user interests and career info
// @route   PUT /api/users/interests
const updateInterests = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.interests = req.body.interests || user.interests;
      user.educationLevel = req.body.educationLevel || user.educationLevel;
      user.careerGoals = req.body.careerGoals || user.careerGoals;
      user.careerDomain = req.body.careerDomain || user.careerDomain;
      
      await user.save();
      res.json({
        interests: user.interests,
        educationLevel: user.educationLevel,
        careerGoals: user.careerGoals,
        careerDomain: user.careerDomain
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user progress
// @route   PUT /api/users/progress
const updateProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.progress.roadmapId = req.body.roadmapId || user.progress.roadmapId;
      user.progress.completedStages = req.body.completedStages || user.progress.completedStages;
      user.progress.totalProgress = req.body.totalProgress || user.progress.totalProgress;
      
      await user.save();
      res.json({ progress: user.progress });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Save a job
// @route   POST /api/users/save-job
const saveJob = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      const jobId = req.body.jobId;
      if (!user.savedJobs.includes(jobId)) {
        user.savedJobs.push(jobId);
        await user.save();
      }
      res.json({ savedJobs: user.savedJobs });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  updateSkills,
  updateInterests,
  updateProgress,
  saveJob
};
