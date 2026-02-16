const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: String,
  provider: String,
  url: String
}, { _id: false });

const stageSchema = new mongoose.Schema({
  order: Number,
  title: String,
  description: String,
  duration: String,
  courses: [courseSchema],
  certifications: [String],
  projects: [String],
  milestones: [String]
}, { _id: false });

const roadmapSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  domain: {
    type: String,
    required: true,
    enum: ['data-science', 'web-development', 'ai-engineer', 'cybersecurity', 'product-manager', 'cloud-computing', 'mobile-development', 'devops']
  },
  title: {
    type: String,
    required: true
  },
  stages: [stageSchema],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Roadmap', roadmapSchema);
