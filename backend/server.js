const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (for demo without MongoDB)
const users = [];
const roadmaps = [];
let userIdCounter = 1;
let roadmapIdCounter = 1;

// JWT Secret
const JWT_SECRET = 'carrermap_secret_key_2024';

// Sample jobs data
const sampleJobs = [
  {
    _id: '1',
    title: 'Junior Data Scientist',
    company: 'TechCorp Inc.',
    location: 'Remote',
    type: 'full-time',
    domain: 'data-science',
    description: 'Join our data science team to analyze data, build ML models, and derive insights.',
    requirements: ['Python', 'SQL', 'Machine Learning', 'Pandas'],
    applyUrl: 'https://example.com/apply',
    salary: '$70,000 - $90,000',
    postedAt: new Date()
  },
  {
    _id: '2',
    title: 'Junior Web Developer',
    company: 'WebSolutions Ltd.',
    location: 'San Francisco, CA',
    type: 'full-time',
    domain: 'web-development',
    description: 'Build modern web applications using React and Node.js.',
    requirements: ['JavaScript', 'React', 'HTML/CSS', 'Git'],
    applyUrl: 'https://example.com/apply',
    salary: '$80,000 - $100,000',
    postedAt: new Date()
  },
  {
    _id: '3',
    title: 'Data Analyst Internship',
    company: 'DataDriven Analytics',
    location: 'New York, NY',
    type: 'internship',
    domain: 'data-science',
    description: 'Perfect for students! Learn data analysis while working on real projects.',
    requirements: ['Excel', 'SQL', 'Basic Python'],
    applyUrl: 'https://example.com/apply',
    salary: '$25/hour',
    postedAt: new Date()
  },
  {
    _id: '4',
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'full-time',
    domain: 'web-development',
    description: 'Create beautiful, responsive user interfaces for our SaaS product.',
    requirements: ['React', 'TypeScript', 'CSS', 'Figma'],
    applyUrl: 'https://example.com/apply',
    salary: '$90,000 - $120,000',
    postedAt: new Date()
  },
  {
    _id: '5',
    title: 'Junior AI Engineer',
    company: 'AI Innovations',
    location: 'Seattle, WA',
    type: 'full-time',
    domain: 'ai-engineer',
    description: 'Work on cutting-edge AI projects including NLP and computer vision.',
    requirements: ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning'],
    applyUrl: 'https://example.com/apply',
    salary: '$100,000 - $130,000',
    postedAt: new Date()
  },
  {
    _id: '6',
    title: 'Security Analyst',
    company: 'SecureTech',
    location: 'Washington, DC',
    type: 'full-time',
    domain: 'cybersecurity',
    description: 'Monitor systems, conduct penetration testing, and ensure security compliance.',
    requirements: ['Network Security', 'SIEM', 'Penetration Testing'],
    applyUrl: 'https://example.com/apply',
    salary: '$85,000 - $110,000',
    postedAt: new Date()
  }
];

// Roadmap templates
const roadmapTemplates = {
  'data-science': {
    domain: 'Data Science',
    stages: [
      { order: 1, title: 'Foundation & Statistics', description: 'Master the fundamentals of statistics, probability, and data analysis.', duration: '4-6 weeks', courses: [{ title: 'Statistics with Python', provider: 'Coursera' }, { title: 'Probability Theory', provider: 'Khan Academy' }], certifications: ['Google Data Analytics', 'IBM Data Science'], projects: ['Exploratory Data Analysis'], milestones: ['Complete 3 statistical projects'] },
      { order: 2, title: 'Python Programming', description: 'Learn Python fundamentals with focus on data manipulation.', duration: '6-8 weeks', courses: [{ title: 'Python for Data Science', provider: 'DataCamp' }, { title: 'Pandas Documentation', provider: 'Official' }], certifications: ['PCEP Python Certification'], projects: ['Data cleaning pipeline'], milestones: ['Build 5 Python projects'] },
      { order: 3, title: 'Machine Learning Fundamentals', description: 'Understand and implement core ML algorithms.', duration: '8-10 weeks', courses: [{ title: 'Machine Learning Specialization', provider: 'Coursera' }], certifications: ['AWS Machine Learning'], projects: ['Price prediction model'], milestones: ['Complete 3 ML projects'] },
      { order: 4, title: 'Deep Learning & Neural Networks', description: 'Master deep learning frameworks and neural networks.', duration: '8-12 weeks', courses: [{ title: 'Deep Learning Specialization', provider: 'Coursera' }], certifications: ['TensorFlow Developer'], projects: ['Image classifier'], milestones: ['Build 2 deep learning projects'] }
    ]
  },
  'web-development': {
    domain: 'Web Development',
    stages: [
      { order: 1, title: 'HTML & CSS Fundamentals', description: 'Learn the building blocks of web pages.', duration: '3-4 weeks', courses: [{ title: 'HTML & CSS Complete', provider: 'freeCodeCamp' }], certifications: ['HTML5 Developer'], projects: ['Personal portfolio'], milestones: ['Build 3 static websites'] },
      { order: 2, title: 'JavaScript Essentials', description: 'Master JavaScript from fundamentals to advanced concepts.', duration: '6-8 weeks', courses: [{ title: 'JavaScript Algorithms', provider: 'freeCodeCamp' }], certifications: ['JavaScript Certification'], projects: ['Interactive to-do app'], milestones: ['Complete 5 JS projects'] },
      { order: 3, title: 'Frontend Frameworks', description: 'Learn React.js - the most popular frontend library.', duration: '6-8 weeks', courses: [{ title: 'React - The Complete Guide', provider: 'Udemy' }], certifications: ['Meta Frontend Developer'], projects: ['E-commerce application'], milestones: ['Build 3 React apps'] },
      { order: 4, title: 'Backend Development', description: 'Learn Node.js and Express for server-side development.', duration: '6-8 weeks', courses: [{ title: 'Node.js Developer', provider: 'freeCodeCamp' }], certifications: ['Meta Backend Developer'], projects: ['REST API'], milestones: ['Build REST API'] }
    ]
  },
  'ai-engineer': {
    domain: 'AI Engineering',
    stages: [
      { order: 1, title: 'Python & Math Foundations', description: 'Master Python programming and mathematical foundations.', duration: '6-8 weeks', courses: [{ title: 'Python for AI', provider: 'Coursera' }, { title: 'Linear Algebra', provider: 'Khan Academy' }], certifications: ['Python Institute PCAP'], projects: ['Math implementations'], milestones: ['Master NumPy & SciPy'] },
      { order: 2, title: 'Machine Learning Core', description: 'Understand ML algorithms and their foundations.', duration: '8-10 weeks', courses: [{ title: 'Machine Learning', provider: 'Stanford Online' }], certifications: ['AWS Machine Learning'], projects: ['ML models from scratch'], milestones: ['Implement algorithms'] },
      { order: 3, title: 'Deep Learning Advanced', description: 'Master neural networks and transformers.', duration: '10-12 weeks', courses: [{ title: 'Deep Learning Specialization', provider: 'Coursera' }], certifications: ['TensorFlow Developer'], projects: ['Transformer model'], milestones: ['Build GPT model'] }
    ]
  },
  'cybersecurity': {
    domain: 'Cybersecurity',
    stages: [
      { order: 1, title: 'IT Fundamentals', description: 'Build strong IT and networking foundations.', duration: '4-6 weeks', courses: [{ title: 'IT Support Fundamentals', provider: 'Google' }], certifications: ['CompTIA IT Fundamentals'], projects: ['Network setup'], milestones: ['Complete networking labs'] },
      { order: 2, title: 'Security Fundamentals', description: 'Learn core cybersecurity concepts.', duration: '6-8 weeks', courses: [{ title: 'Cybersecurity Specialization', provider: 'Coursera' }], certifications: ['CompTIA Security+'], projects: ['Security assessment'], milestones: ['Understand attack vectors'] },
      { order: 3, title: 'Network Security', description: 'Master network security tools and techniques.', duration: '6-8 weeks', courses: [{ title: 'Network Security', provider: 'SANS' }], certifications: ['CCNP Security'], projects: ['Configure firewall'], milestones: ['Deploy network security'] }
    ]
  },
  'product-manager': {
    domain: 'Product Management',
    stages: [
      { order: 1, title: 'Product Management Basics', description: 'Understand PM fundamentals and methodologies.', duration: '4-6 weeks', courses: [{ title: 'Product Management Specialization', provider: 'Coursera' }], certifications: ['Product Management Certificate'], projects: ['Product roadmap'], milestones: ['Complete PM fundamentals'] },
      { order: 2, title: 'User Research & Analytics', description: 'Learn user research and product analytics.', duration: '4-6 weeks', courses: [{ title: 'User Research', provider: 'Interaction Design' }], certifications: ['Google Analytics'], projects: ['User research report'], milestones: ['Conduct user interviews'] },
      { order: 3, title: 'Product Design & Development', description: 'Master product design thinking.', duration: '6-8 weeks', courses: [{ title: 'Design Thinking', provider: 'Stanford' }], certifications: ['CSPO'], projects: ['MVP design'], milestones: ['Launch product feature'] }
    ]
  },
  'cloud-computing': {
    domain: 'Cloud Computing',
    stages: [
      { order: 1, title: 'Cloud Fundamentals', description: 'Understand cloud computing concepts.', duration: '3-4 weeks', courses: [{ title: 'Cloud Computing Basics', provider: 'Coursera' }], certifications: ['AWS Cloud Practitioner'], projects: ['Cloud architecture diagram'], milestones: ['Understand IaaS/PaaS/SaaS'] },
      { order: 2, title: 'AWS Core Services', description: 'Master core AWS services.', duration: '6-8 weeks', courses: [{ title: 'AWS Solutions Architect', provider: 'AWS' }], certifications: ['AWS Solutions Architect Associate'], projects: ['VPC setup'], milestones: ['Deploy scalable architecture'] },
      { order: 3, title: 'DevOps & Automation', description: 'Learn DevOps and automation tools.', duration: '6-8 weeks', courses: [{ title: 'DevOps Specialization', provider: 'Coursera' }], certifications: ['AWS DevOps Engineer'], projects: ['CI/CD pipeline'], milestones: ['Build automation pipeline'] }
    ]
  },
  'mobile-development': {
    domain: 'Mobile Development',
    stages: [
      { order: 1, title: 'Programming Foundations', description: 'Learn programming fundamentals.', duration: '4-6 weeks', courses: [{ title: 'Dart Programming', provider: 'Udemy' }], certifications: ['Dart Certification'], projects: ['Console apps'], milestones: ['Master language syntax'] },
      { order: 2, title: 'Flutter Development', description: 'Master Flutter for cross-platform development.', duration: '8-10 weeks', courses: [{ title: 'Flutter Complete', provider: 'Udemy' }], certifications: ['Flutter Developer Certificate'], projects: ['Todo app'], milestones: ['Build 5 Flutter apps'] },
      { order: 3, title: 'Backend & APIs', description: 'Connect mobile apps to backend services.', duration: '4-6 weeks', courses: [{ title: 'Firebase Course', provider: 'Google' }], certifications: ['Firebase Certification'], projects: ['Social app with auth'], milestones: ['Integrate Firebase'] }
    ]
  },
  'devops': {
    domain: 'DevOps Engineering',
    stages: [
      { order: 1, title: 'Linux & Scripting', description: 'Master Linux and automation scripting.', duration: '4-6 weeks', courses: [{ title: 'Linux Fundamentals', provider: 'Linux Foundation' }], certifications: ['RHCSA'], projects: ['Automation scripts'], milestones: ['Manage Linux servers'] },
      { order: 2, title: 'Version Control & CI/CD', description: 'Learn Git and continuous integration.', duration: '4-6 weeks', courses: [{ title: 'Git Complete', provider: 'Atlassian' }], certifications: ['GitHub Certification'], projects: ['Git workflow'], milestones: ['Build CI/CD'] },
      { order: 3, title: 'Containerization', description: 'Master Docker and Kubernetes.', duration: '6-8 weeks', courses: [{ title: 'Docker Mastery', provider: 'Udemy' }], certifications: ['Docker Certification'], projects: ['Containerize apps'], milestones: ['Build Docker images'] }
    ]
  }
};

// Helper: generate token
const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: '30d' });
};

// Helper: authenticate middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authorized' });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = users.find(u => u._id === decoded.id);
    next();
  } catch {
    res.status(401).json({ message: 'Not authorized' });
  }
};

// ==================== ROUTES ====================

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = { _id: userIdCounter++, name, email, password: hashedPassword, skills: [], interests: [], educationLevel: '', careerGoals: '', careerDomain: '', progress: { roadmapId: null, completedStages: [], totalProgress: 0 }, savedJobs: [] };
  users.push(user);
  res.status(201).json({ _id: user._id, name: user.name, email: user.email, token: generateToken(user._id) });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  res.json({ _id: user._id, name: user.name, email: user.email, token: generateToken(user._id) });
});

app.get('/api/auth/me', authenticate, (req, res) => {
  const { password, ...userWithoutPassword } = req.user;
  res.json(userWithoutPassword);
});

// User Routes
app.get('/api/users/profile', authenticate, (req, res) => {
  const { password, ...userWithoutPassword } = req.user;
  res.json(userWithoutPassword);
});

app.put('/api/users/interests', authenticate, (req, res) => {
  const user = users.find(u => u._id === req.user._id);
  user.interests = req.body.interests || user.interests;
  user.educationLevel = req.body.educationLevel || user.educationLevel;
  user.careerGoals = req.body.careerGoals || user.careerGoals;
  user.careerDomain = req.body.careerDomain || user.careerDomain;
  res.json({ interests: user.interests, educationLevel: user.educationLevel, careerGoals: user.careerGoals, careerDomain: user.careerDomain });
});

app.put('/api/users/skills', authenticate, (req, res) => {
  const user = users.find(u => u._id === req.user._id);
  user.skills = req.body.skills || user.skills;
  res.json({ skills: user.skills });
});

app.put('/api/users/progress', authenticate, (req, res) => {
  const user = users.find(u => u._id === req.user._id);
  user.progress.roadmapId = req.body.roadmapId || user.progress.roadmapId;
  user.progress.completedStages = req.body.completedStages || user.progress.completedStages;
  user.progress.totalProgress = req.body.totalProgress || user.progress.totalProgress;
  res.json({ progress: user.progress });
});

// Roadmap Routes
app.get('/api/roadmap/domains', (req, res) => {
  const domains = Object.keys(roadmapTemplates).map(key => ({
    id: key,
    name: roadmapTemplates[key].domain,
    stages: roadmapTemplates[key].stages.length
  }));
  res.json(domains);
});

app.post('/api/roadmap/generate', authenticate, (req, res) => {
  const { domain, skills, interests, educationLevel, careerGoals } = req.body;
  if (!roadmapTemplates[domain]) {
    return res.status(400).json({ message: 'Invalid career domain' });
  }
  const template = roadmapTemplates[domain];
  const roadmap = { _id: roadmapIdCounter++, userId: req.user._id, domain, title: `${template.domain} Career Roadmap`, stages: template.stages, isActive: true, createdAt: new Date() };
  roadmaps.push(roadmap);
  
  // Update user
  const user = users.find(u => u._id === req.user._id);
  user.progress.roadmapId = roadmap._id;
  user.careerDomain = domain;
  user.skills = skills || [];
  user.interests = interests || [];
  user.educationLevel = educationLevel || '';
  user.careerGoals = careerGoals || '';
  
  res.status(201).json(roadmap);
});

app.get('/api/roadmap/:id', authenticate, (req, res) => {
  const roadmap = roadmaps.find(r => r._id == req.params.id);
  if (!roadmap) return res.status(404).json({ message: 'Roadmap not found' });
  res.json(roadmap);
});

// Job Routes
app.get('/api/jobs', (req, res) => {
  const { domain, type, search } = req.query;
  let filtered = [...sampleJobs];
  if (domain && domain !== 'all') filtered = filtered.filter(j => j.domain === domain);
  if (type && type !== 'all') filtered = filtered.filter(j => j.type === type);
  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(j => j.title.toLowerCase().includes(s) || j.company.toLowerCase().includes(s));
  }
  res.json(filtered);
});

app.get('/api/jobs/recommendations/:domain', (req, res) => {
  const jobs = sampleJobs.filter(j => j.domain === req.params.domain).slice(0, 6);
  res.json(jobs.length > 0 ? jobs : sampleJobs.slice(0, 6));
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Career MyMap API is running (in-memory mode)' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
