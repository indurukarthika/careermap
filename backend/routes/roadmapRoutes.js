const express = require('express');
const router = express.Router();
const { 
  generateRoadmap, 
  getRoadmap, 
  getUserRoadmaps,
  getDomains 
} = require('../controllers/roadmapController');
const { protect } = require('../middleware/auth');

router.post('/generate', protect, generateRoadmap);
router.get('/domains', getDomains);
router.get('/:id', getRoadmap);
router.get('/user/:userId', protect, getUserRoadmaps);

module.exports = router;
