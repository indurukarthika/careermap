const Job = require('../models/Job');

// Sample job data for seeding
const sampleJobs = [
  {
    title: 'Junior Data Scientist',
    company: 'TechCorp Inc.',
    location: 'Remote',
    type: 'full-time',
    domain: 'data-science',
    description: 'Join our data science team to analyze data, build ML models, and derive insights that drive business decisions.',
    requirements: ['Python', 'SQL', 'Machine Learning', 'Pandas', 'Statistics'],
    applyUrl: 'https://example.com/apply',
    salary: '$70,000 - $90,000'
  },
  {
    title: 'Data Analyst Internship',
    company: 'DataDriven Analytics',
    location: 'New York, NY',
    type: 'internship',
    domain: 'data-science',
    description: 'Perfect for students! Learn data analysis while working on real projects.',
    requirements: ['Excel', 'SQL', 'Basic Python', 'Tableau'],
    applyUrl: 'https://example.com/apply',
    salary: '$25/hour'
  },
  {
    title: 'Junior Web Developer',
    company: 'WebSolutions Ltd.',
    location: 'San Francisco, CA',
    type: 'full-time',
    domain: 'web-development',
    description: 'Build modern web applications using React and Node.js.',
    requirements: ['JavaScript', 'React', 'HTML/CSS', 'Git'],
    applyUrl: 'https://example.com/apply',
    salary: '$80,000 - $100,000'
  },
  {
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'full-time',
    domain: 'web-development',
    description: 'Create beautiful, responsive user interfaces for our SaaS product.',
    requirements: ['React', 'TypeScript', 'CSS', 'Figma'],
    applyUrl: 'https://example.com/apply',
    salary: '$90,000 - $120,000'
  },
  {
    title: 'Web Development Intern',
    company: 'Digital Agency Co.',
    location: 'Austin, TX',
    type: 'internship',
    domain: 'web-development',
    description: 'Learn web development from experienced mentors while contributing to real projects.',
    requirements: ['HTML', 'CSS', 'JavaScript basics'],
    applyUrl: 'https://example.com/apply',
    salary: '$20/hour'
  },
  {
    title: 'Junior AI Engineer',
    company: 'AI Innovations',
    location: 'Seattle, WA',
    type: 'full-time',
    domain: 'ai-engineer',
    description: 'Work on cutting-edge AI projects including NLP and computer vision.',
    requirements: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning'],
    applyUrl: 'https://example.com/apply',
    salary: '$100,000 - $130,000'
  },
  {
    title: 'ML Research Intern',
    company: 'DeepMind Labs',
    location: 'Boston, MA',
    type: 'internship',
    domain: 'ai-engineer',
    description: 'Conduct research on machine learning algorithms and publish papers.',
    requirements: ['Python', 'Linear Algebra', 'PyTorch', 'Research experience'],
    applyUrl: 'https://example.com/apply',
    salary: '$40/hour'
  },
  {
    title: 'Security Analyst',
    company: 'SecureTech',
    location: 'Washington, DC',
    type: 'full-time',
    domain: 'cybersecurity',
    description: 'Monitor systems, conduct penetration testing, and ensure security compliance.',
    requirements: ['Network Security', 'SIEM', 'Penetration Testing', 'Security+'],
    applyUrl: 'https://example.com/apply',
    salary: '$85,000 - $110,000'
  },
  {
    title: 'Cybersecurity Internship',
    company: 'CyberDefense Corp.',
    location: 'Remote',
    type: 'internship',
    domain: 'cybersecurity',
    description: 'Learn cybersecurity fundamentals and assist in security operations.',
    requirements: ['Basic networking', 'Linux', 'Security concepts'],
    applyUrl: 'https://example.com/apply',
    salary: '$25/hour'
  },
  {
    title: 'Associate Product Manager',
    company: 'ProductFirst',
    location: 'Chicago, IL',
    type: 'full-time',
    domain: 'product-manager',
    description: 'Work on product strategy, gather requirements, and coordinate with engineering.',
    requirements: ['Product management', 'Agile', 'Data analysis', 'Communication'],
    applyUrl: 'https://example.com/apply',
    salary: '$75,000 - $95,000'
  },
  {
    title: 'Product Management Intern',
    company: 'Innovation Labs',
    location: 'Los Angeles, CA',
    type: 'internship',
    domain: 'product-manager',
    description: 'Assist product managers in research, planning, and feature development.',
    requirements: ['Business acumen', 'Communication', 'Basic analytics'],
    applyUrl: 'https://example.com/apply',
    salary: '$30/hour'
  },
  {
    title: 'Cloud Engineer',
    company: 'CloudFirst Technologies',
    location: 'Denver, CO',
    type: 'full-time',
    domain: 'cloud-computing',
    description: 'Design and manage cloud infrastructure on AWS and Azure.',
    requirements: ['AWS', 'Azure', 'Terraform', 'Docker', 'Kubernetes'],
    applyUrl: 'https://example.com/apply',
    salary: '$110,000 - $140,000'
  },
  {
    title: 'Cloud Internship',
    company: 'TechGiant Corp.',
    location: 'Phoenix, AZ',
    type: 'internship',
    domain: 'cloud-computing',
    description: 'Learn cloud technologies while working on real cloud infrastructure projects.',
    requirements: ['Basic AWS', 'Linux', 'Networking basics'],
    applyUrl: 'https://example.com/apply',
    salary: '$28/hour'
  },
  {
    title: 'Mobile Developer',
    company: 'AppVenture',
    location: 'Miami, FL',
    type: 'full-time',
    domain: 'mobile-development',
    description: 'Build cross-platform mobile applications using Flutter.',
    requirements: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
    applyUrl: 'https://example.com/apply',
    salary: '$85,000 - $110,000'
  },
  {
    title: 'Junior DevOps Engineer',
    company: 'DevOps Solutions',
    location: 'Portland, OR',
    type: 'full-time',
    domain: 'devops',
    description: 'Manage CI/CD pipelines, containers, and cloud infrastructure.',
    requirements: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Linux'],
    applyUrl: 'https://example.com/apply',
    salary: '$95,000 - $120,000'
  },
  {
    title: 'DevOps Internship',
    company: 'TechStartup Inc.',
    location: 'Remote',
    type: 'internship',
    domain: 'devops',
    description: 'Learn DevOps practices and help automate deployment processes.',
    requirements: ['Bash', 'Git', 'Basic Docker', 'Linux'],
    applyUrl: 'https://example.com/apply',
    salary: '$25/hour'
  }
];

// @desc    Get jobs with filters
// @route   GET /api/jobs
const getJobs = async (req, res) => {
  try {
    const { domain, type, search } = req.query;
    
    let query = {};
    
    if (domain && domain !== 'all') {
      query.domain = domain;
    }
    
    if (type && type !== 'all') {
      query.type = type;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const jobs = await Job.find(query).sort({ postedAt: -1 });
    
    // If no jobs in database, return sample data
    if (jobs.length === 0) {
      return res.json(sampleJobs);
    }
    
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get job by ID
// @route   GET /api/jobs/:id
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (job) {
      res.json(job);
    } else {
      // Return sample job if not found
      const sampleJob = sampleJobs.find(j => j._id === req.params.id);
      if (sampleJob) {
        return res.json(sampleJob);
      }
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Seed jobs database
// @route   POST /api/jobs/seed
const seedJobs = async (req, res) => {
  try {
    await Job.deleteMany({});
    const jobs = await Job.insertMany(sampleJobs);
    res.json({ message: 'Jobs seeded successfully', count: jobs.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get job recommendations based on domain
// @route   GET /api/jobs/recommendations/:domain
const getJobRecommendations = async (req, res) => {
  try {
    const { domain } = req.params;
    
    const jobs = await Job.find({ 
      domain: domain,
      type: { $in: ['full-time', 'internship'] }
    }).limit(10);

    // Return sample data if no jobs found
    if (jobs.length === 0) {
      const recommendations = sampleJobs.filter(j => j.domain === domain).slice(0, 6);
      return res.json(recommendations.length > 0 ? recommendations : sampleJobs.slice(0, 6));
    }

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getJobs,
  getJobById,
  seedJobs,
  getJobRecommendations
};
