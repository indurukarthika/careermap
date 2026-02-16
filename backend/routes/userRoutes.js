const express = require('express');
const router = express.Router();
const { 
  getProfile, 
  updateProfile, 
  updateSkills, 
  updateInterests, 
  updateProgress,
  saveJob
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/skills', protect, updateSkills);
router.put('/interests', protect, updateInterests);
router.put('/progress', protect, updateProgress);
router.post('/save-job', protect, saveJob);

module.exports = router;
