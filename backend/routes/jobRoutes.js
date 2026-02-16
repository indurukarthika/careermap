const express = require('express');
const router = express.Router();
const { 
  getJobs, 
  getJobById, 
  seedJobs,
  getJobRecommendations 
} = require('../controllers/jobController');

router.get('/', getJobs);
router.get('/seed', seedJobs);
router.get('/recommendations/:domain', getJobRecommendations);
router.get('/:id', getJobById);

module.exports = router;
