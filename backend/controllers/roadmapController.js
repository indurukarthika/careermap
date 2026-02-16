const Roadmap = require('../models/Roadmap');
const User = require('../models/User');

// AI Roadmap Generation Templates
const roadmapTemplates = {
  'data-science': {
    domain: 'Data Science',
    stages: [
      {
        order: 1,
        title: 'Foundation & Statistics',
        description: 'Master the fundamentals of statistics, probability, and data analysis foundations.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Statistics with Python', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'Probability Theory', provider: 'Khan Academy', url: 'https://khanacademy.org' },
          { title: 'Introduction to Data Science', provider: 'edX', url: 'https://edx.org' }
        ],
        certifications: ['Google Data Analytics', 'IBM Data Science'],
        projects: ['Exploratory Data Analysis on Kaggle', 'Statistical Analysis Report'],
        milestones: ['Complete 3 statistical projects', 'Score 80%+ on assessment']
      },
      {
        order: 2,
        title: 'Python Programming',
        description: 'Learn Python fundamentals with focus on data manipulation and analysis libraries.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Python for Data Science', provider: 'DataCamp', url: 'https://datacamp.com' },
          { title: 'Python Bootcamp', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'Pandas Documentation', provider: 'Official', url: 'https://pandas.pydata.org' }
        ],
        certifications: ['PCEP Python Certification', 'Microsoft Python Certification'],
        projects: ['Data cleaning pipeline', 'Python automation scripts'],
        milestones: ['Build 5 Python projects', 'Master Pandas & NumPy']
      },
      {
        order: 3,
        title: 'Machine Learning Fundamentals',
        description: 'Understand and implement core machine learning algorithms.',
        duration: '8-10 weeks',
        courses: [
          { title: 'Machine Learning Specialization', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'ML Algorithms', provider: 'Udacity', url: 'https://udacity.com' },
          { title: 'Scikit-learn Documentation', provider: 'Official', url: 'https://scikit-learn.org' }
        ],
        certifications: ['AWS Machine Learning', 'TensorFlow Developer'],
        projects: ['Price prediction model', 'Customer segmentation'],
        milestones: ['Complete 3 ML projects', 'Deploy model to production']
      },
      {
        order: 4,
        title: 'Deep Learning & Neural Networks',
        description: 'Master deep learning frameworks and neural network architectures.',
        duration: '8-12 weeks',
        courses: [
          { title: 'Deep Learning Specialization', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'PyTorch Bootcamp', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'TensorFlow Developer Certificate', provider: 'Google', url: 'https://tensorflow.org' }
        ],
        certifications: ['TensorFlow Developer', 'DeepLearning.AI Certificate'],
        projects: ['Image classifier', 'NLP sentiment analysis'],
        milestones: ['Build 2 deep learning projects', 'Deploy model on cloud']
      },
      {
        order: 5,
        title: 'Advanced Topics & Portfolio',
        description: 'Specialize in advanced areas and build a strong portfolio.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Advanced ML', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'MLOps Specialization', provider: 'Coursera', url: 'https://coursera.org' }
        ],
        certifications: ['MLOps Engineer', 'Google Cloud ML Engineer'],
        projects: ['End-to-end ML pipeline', 'Kaggle competition'],
        milestones: ['Complete Kaggle competition', 'Build portfolio website']
      }
    ]
  },
  'web-development': {
    domain: 'Web Development',
    stages: [
      {
        order: 1,
        title: 'HTML & CSS Fundamentals',
        description: 'Learn the building blocks of web pages with HTML5 and CSS3.',
        duration: '3-4 weeks',
        courses: [
          { title: 'HTML & CSS Complete', provider: 'freeCodeCamp', url: 'https://freecodecamp.org' },
          { title: 'Web Design for Beginners', provider: 'Udemy', url: 'https://udemy.com' }
        ],
        certifications: ['HTML5 Developer Certificate'],
        projects: ['Personal portfolio website', 'Landing page'],
        milestones: ['Build 3 static websites', 'Master CSS Grid & Flexbox']
      },
      {
        order: 2,
        title: 'JavaScript Essentials',
        description: 'Master JavaScript from fundamentals to advanced concepts.',
        duration: '6-8 weeks',
        courses: [
          { title: 'JavaScript Algorithms', provider: 'freeCodeCamp', url: 'https://freecodecamp.org' },
          { title: 'Modern JavaScript', provider: 'Udemy', url: 'https://udemy.com' }
        ],
        certifications: ['JavaScript Certification', 'Oracle JavaScript'],
        projects: ['Interactive to-do app', 'Weather dashboard'],
        milestones: ['Complete 5 JS projects', 'Master ES6+ features']
      },
      {
        order: 3,
        title: 'Frontend Frameworks',
        description: 'Learn React.js - the most popular frontend library.',
        duration: '6-8 weeks',
        courses: [
          { title: 'React - The Complete Guide', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'React Documentation', provider: 'Official', url: 'https://react.dev' }
        ],
        certifications: ['Meta Frontend Developer', 'React Professional'],
        projects: ['E-commerce application', 'Social media dashboard'],
        milestones: ['Build 3 React apps', 'Master state management']
      },
      {
        order: 4,
        title: 'Backend Development',
        description: 'Learn Node.js and Express for server-side development.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Node.js Developer', provider: 'freeCodeCamp', url: 'https://freecodecamp.org' },
          { title: 'Express.js Guide', provider: 'Official', url: 'https://expressjs.com' }
        ],
        certifications: ['Meta Backend Developer', 'Node.js Certification'],
        projects: ['REST API', 'Authentication system'],
        milestones: ['Build REST API', 'Implement JWT auth']
      },
      {
        order: 5,
        title: 'Database & Deployment',
        description: 'Master databases and deployment strategies.',
        duration: '4-6 weeks',
        courses: [
          { title: 'MongoDB University', provider: 'MongoDB', url: 'https://university.mongodb.com' },
          { title: 'PostgreSQL Course', provider: 'freeCodeCamp', url: 'https://freecodecamp.org' }
        ],
        certifications: ['MongoDB Developer', 'AWS Solutions Architect'],
        projects: ['Full-stack application', 'CI/CD pipeline'],
        milestones: ['Deploy to production', 'Set up monitoring']
      }
    ]
  },
  'ai-engineer': {
    domain: 'AI Engineering',
    stages: [
      {
        order: 1,
        title: 'Python & Math Foundations',
        description: 'Master Python programming and mathematical foundations for AI.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Python for AI', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'Linear Algebra', provider: 'Khan Academy', url: 'https://khanacademy.org' }
        ],
        certifications: ['Python Institute PCAP'],
        projects: ['Math implementations', 'Python AI libraries'],
        milestones: ['Master NumPy & SciPy', 'Complete math assessments']
      },
      {
        order: 2,
        title: 'Machine Learning Core',
        description: 'Understand ML algorithms and their mathematical foundations.',
        duration: '8-10 weeks',
        courses: [
          { title: 'Machine Learning', provider: 'Stanford Online', url: 'https://stanford.edu' },
          { title: 'ML Specialization', provider: 'Coursera', url: 'https://coursera.org' }
        ],
        certifications: ['AWS Machine Learning', 'Google ML'],
        projects: ['ML models from scratch', 'Kaggle competitions'],
        milestones: ['Implement algorithms', 'Win Kaggle competition']
      },
      {
        order: 3,
        title: 'Deep Learning Advanced',
        description: 'Master neural networks, transformers, and advanced architectures.',
        duration: '10-12 weeks',
        courses: [
          { title: 'Deep Learning Specialization', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'Transformers Course', provider: 'Hugging Face', url: 'https://huggingface.co' }
        ],
        certifications: ['TensorFlow Developer', 'PyTorch Certification'],
        projects: ['Transformer model', 'LLM fine-tuning'],
        milestones: ['Build GPT model', 'Deploy AI application']
      },
      {
        order: 4,
        title: 'AI Specialization',
        description: 'Focus on computer vision, NLP, or reinforcement learning.',
        duration: '8-10 weeks',
        courses: [
          { title: 'Computer Vision', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'NLP Specialization', provider: 'Coursera', url: 'https://coursera.org' }
        ],
        certifications: ['DeepLearning.AI', 'NVIDIA AI'],
        projects: ['Image recognition system', 'Chatbot'],
        milestones: ['Complete specialization', 'Build production AI']
      },
      {
        order: 5,
        title: 'MLOps & Production',
        description: 'Learn to deploy and maintain AI models in production.',
        duration: '6-8 weeks',
        courses: [
          { title: 'MLOps Specialization', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'ML Engineering', provider: 'Udacity', url: 'https://udacity.com' }
        ],
        certifications: ['MLOps Engineer', 'Google Cloud ML'],
        projects: ['ML pipeline', 'Model monitoring'],
        milestones: ['Deploy to cloud', 'Set up monitoring']
      }
    ]
  },
  'cybersecurity': {
    domain: 'Cybersecurity',
    stages: [
      {
        order: 1,
        title: 'IT Fundamentals',
        description: 'Build strong IT and networking foundations.',
        duration: '4-6 weeks',
        courses: [
          { title: 'IT Support Fundamentals', provider: 'Google', url: 'https://coursera.org' },
          { title: 'Networking Basics', provider: 'Cisco', url: 'https://cisco.com' }
        ],
        certifications: ['CompTIA IT Fundamentals', 'CCNA'],
        projects: ['Network setup', 'Troubleshooting exercises'],
        milestones: ['Complete networking labs', 'Pass practice exams']
      },
      {
        order: 2,
        title: 'Security Fundamentals',
        description: 'Learn core cybersecurity concepts and principles.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Cybersecurity Specialization', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'Security+ Preparation', provider: 'CompTIA', url: 'https://comptia.org' }
        ],
        certifications: ['CompTIA Security+', 'CEH'],
        projects: ['Security assessment', 'Vulnerability scan'],
        milestones: ['Understand attack vectors', 'Complete security labs']
      },
      {
        order: 3,
        title: 'Network Security',
        description: 'Master network security tools and techniques.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Network Security', provider: 'SANS', url: 'https://sans.org' },
          { title: 'Firewall Configuration', provider: 'Palo Alto', url: 'https://paloaltonetworks.com' }
        ],
        certifications: ['CCNP Security', 'Fortinet NSE4'],
        projects: ['Configure firewall', 'Set up IDS/IPS'],
        milestones: ['Deploy network security', 'Pass certification']
      },
      {
        order: 4,
        title: 'Penetration Testing',
        description: 'Learn ethical hacking and penetration testing.',
        duration: '8-10 weeks',
        courses: [
          { title: 'Ethical Hacking', provider: 'EC-Council', url: 'https://eccouncil.org' },
          { title: 'Penetration Testing', provider: 'Offensive Security', url: 'https://offensive-security.com' }
        ],
        certifications: ['CEH', 'OSCP'],
        projects: ['Penetration test report', 'Vulnerability assessment'],
        milestones: ['Complete CTF challenges', 'Pass OSCP']
      },
      {
        order: 5,
        title: 'Specialization & Advanced',
        description: 'Specialize in areas like cloud security or incident response.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Cloud Security', provider: 'AWS', url: 'https://aws.amazon.com' },
          { title: 'Incident Response', provider: 'SANS', url: 'https://sans.org' }
        ],
        certifications: ['CISSP', 'CCSP'],
        projects: ['Security architecture', 'Incident response plan'],
        milestones: ['Complete advanced projects', 'Achieve senior cert']
      }
    ]
  },
  'product-manager': {
    domain: 'Product Management',
    stages: [
      {
        order: 1,
        title: 'Product Management Basics',
        description: 'Understand product management fundamentals and methodologies.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Product Management Specialization', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'Product Management 101', provider: 'Udemy', url: 'https://udemy.com' }
        ],
        certifications: ['Product Management Certificate', 'Pragmatic Marketing'],
        projects: ['Product roadmap', 'User personas'],
        milestones: ['Complete PM fundamentals', 'Build portfolio']
      },
      {
        order: 2,
        title: 'User Research & Analytics',
        description: 'Learn user research techniques and product analytics.',
        duration: '4-6 weeks',
        courses: [
          { title: 'User Research', provider: 'Interaction Design', url: 'https://interaction-design.org' },
          { title: 'Analytics Tools', provider: 'Google', url: 'https://analytics.google.com' }
        ],
        certifications: ['Google Analytics', 'Mixpanel Certification'],
        projects: ['User research report', 'Analytics dashboard'],
        milestones: ['Conduct user interviews', 'Analyze product metrics']
      },
      {
        order: 3,
        title: 'Product Design & Development',
        description: 'Master product design thinking and development processes.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Design Thinking', provider: 'Stanford', url: 'https://dschool.stanford.edu' },
          { title: 'Agile Product Management', provider: 'Scrum.org', url: 'https://scrum.org' }
        ],
        certifications: ['CSPO', 'SAFe Product Owner'],
        projects: ['MVP design', 'Sprint planning'],
        milestones: ['Launch product feature', 'Manage sprints']
      },
      {
        order: 4,
        title: 'Technical Skills',
        description: 'Develop technical understanding for effective PM work.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Technical PM Course', provider: 'Udacity', url: 'https://udacity.com' },
          { title: 'SQL for PMs', provider: 'Mode', url: 'https://mode.com' }
        ],
        certifications: ['Technical PM Certificate'],
        projects: ['Technical specification', 'API documentation'],
        milestones: ['Write PRD', 'Work with engineering']
      },
      {
        order: 5,
        title: 'Career & Portfolio',
        description: 'Build your PM portfolio and prepare for roles.',
        duration: '4-6 weeks',
        courses: [
          { title: 'PM Career Path', provider: 'Product School', url: 'https://productschool.com' },
          { title: 'Interview Prep', provider: 'Exponent', url: 'https://exponent.com' }
        ],
        certifications: ['Senior PM Certificate'],
        projects: ['PM portfolio', 'Case studies'],
        milestones: ['Complete portfolio', 'Land PM role']
      }
    ]
  },
  'cloud-computing': {
    domain: 'Cloud Computing',
    stages: [
      {
        order: 1,
        title: 'Cloud Fundamentals',
        description: 'Understand cloud computing concepts and models.',
        duration: '3-4 weeks',
        courses: [
          { title: 'Cloud Computing Basics', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'AWS Cloud Practitioner', provider: 'AWS', url: 'https://aws.amazon.com' }
        ],
        certifications: ['AWS Cloud Practitioner', 'Azure Fundamentals'],
        projects: ['Cloud architecture diagram', 'Cost estimation'],
        milestones: ['Understand IaaS/PaaS/SaaS', 'Complete cloud labs']
      },
      {
        order: 2,
        title: 'AWS Core Services',
        description: 'Master core AWS services and infrastructure.',
        duration: '6-8 weeks',
        courses: [
          { title: 'AWS Solutions Architect', provider: 'AWS', url: 'https://aws.amazon.com' },
          { title: 'AWS Practice', provider: 'A Cloud Guru', url: 'https://acloudguru.com' }
        ],
        certifications: ['AWS Solutions Architect Associate'],
        projects: ['VPC setup', 'EC2 deployment'],
        milestones: ['Deploy scalable architecture', 'Pass certification']
      },
      {
        order: 3,
        title: 'DevOps & Automation',
        description: 'Learn DevOps practices and automation tools.',
        duration: '6-8 weeks',
        courses: [
          { title: 'DevOps Specialization', provider: 'Coursera', url: 'https://coursera.org' },
          { title: 'Infrastructure as Code', provider: 'Terraform', url: 'https://terraform.io' }
        ],
        certifications: ['AWS DevOps Engineer', 'Terraform Certification'],
        projects: ['CI/CD pipeline', 'Infrastructure automation'],
        milestones: ['Build automation pipeline', 'Deploy using IaC']
      },
      {
        order: 4,
        title: 'Multi-Cloud & Containers',
        description: 'Master containerization and multi-cloud strategies.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Kubernetes Course', provider: 'CNCF', url: 'https://cncf.io' },
          { title: 'Docker Fundamentals', provider: 'Docker', url: 'https://docker.com' }
        ],
        certifications: ['CKA', 'CKAD', 'AWS Advanced Networking'],
        projects: ['Kubernetes cluster', 'Containerized app'],
        milestones: ['Deploy containers', 'Manage K8s cluster']
      },
      {
        order: 5,
        title: 'Cloud Architecture Advanced',
        description: 'Design advanced cloud solutions and prepare for senior roles.',
        duration: '6-8 weeks',
        courses: [
          { title: 'AWS Professional', provider: 'AWS', url: 'https://aws.amazon.com' },
          { title: 'Cloud Security', provider: 'AWS', url: 'https://aws.amazon.com' }
        ],
        certifications: ['AWS Solutions Architect Professional', 'AWS Security Specialty'],
        projects: ['Enterprise architecture', 'Disaster recovery'],
        milestones: ['Pass professional exam', 'Lead cloud projects']
      }
    ]
  },
  'mobile-development': {
    domain: 'Mobile Development',
    stages: [
      {
        order: 1,
        title: 'Programming Foundations',
        description: 'Learn programming fundamentals and mobile concepts.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Dart Programming', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'Swift Basics', provider: 'Apple', url: 'https://developer.apple.com' }
        ],
        certifications: ['Dart Certification', 'Swift Associate'],
        projects: ['Console apps', 'Basic mobile UI'],
        milestones: ['Master language syntax', 'Understand mobile patterns']
      },
      {
        order: 2,
        title: 'Flutter Development',
        description: 'Master Flutter for cross-platform mobile development.',
        duration: '8-10 weeks',
        courses: [
          { title: 'Flutter Complete', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'Flutter Documentation', provider: 'Google', url: 'https://flutter.dev' }
        ],
        certifications: ['Flutter Developer Certificate'],
        projects: ['Todo app', 'E-commerce app'],
        milestones: ['Build 5 Flutter apps', 'Master state management']
      },
      {
        order: 3,
        title: 'Backend & APIs',
        description: 'Connect mobile apps to backend services.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Firebase Course', provider: 'Google', url: 'https://firebase.google.com' },
          { title: 'REST API Development', provider: 'Udemy', url: 'https://udemy.com' }
        ],
        certifications: ['Firebase Certification'],
        projects: ['Social app with auth', 'Real-time chat'],
        milestones: ['Integrate Firebase', 'Build REST API']
      },
      {
        order: 4,
        title: 'Advanced Features',
        description: 'Implement advanced mobile features and best practices.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Advanced Flutter', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'Mobile Testing', provider: 'Flutter', url: 'https://flutter.dev' }
        ],
        certifications: ['Mobile App Certification'],
        projects: ['Location-based app', 'Payment integration'],
        milestones: ['Implement payments', 'Add testing']
      },
      {
        order: 5,
        title: 'App Store Deployment',
        description: 'Prepare and deploy apps to app stores.',
        duration: '3-4 weeks',
        courses: [
          { title: 'App Store Optimization', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'ASO Guide', provider: 'App Annie', url: 'https://appannie.com' }
        ],
        certifications: ['Mobile App Marketing'],
        projects: ['Deploy to stores', 'App store optimization'],
        milestones: ['Publish to both stores', 'Get first downloads']
      }
    ]
  },
  'devops': {
    domain: 'DevOps Engineering',
    stages: [
      {
        order: 1,
        title: 'Linux & Scripting',
        description: 'Master Linux fundamentals and automation scripting.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Linux Fundamentals', provider: 'Linux Foundation', url: 'https://linuxfoundation.org' },
          { title: 'Bash Scripting', provider: 'Udemy', url: 'https://udemy.com' }
        ],
        certifications: ['RHCSA', 'Linux Foundation'],
        projects: ['Automation scripts', 'Linux server setup'],
        milestones: ['Manage Linux servers', 'Write bash scripts']
      },
      {
        order: 2,
        title: 'Version Control & CI/CD',
        description: 'Learn Git and continuous integration/deployment.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Git Complete', provider: 'Atlassian', url: 'https://atlassian.com' },
          { title: 'Jenkins Course', provider: 'Jenkins', url: 'https://jenkins.io' }
        ],
        certifications: ['GitHub Certification', 'Jenkins Certification'],
        projects: ['Git workflow', 'CI/CD pipeline'],
        milestones: ['Master Git branching', 'Build CI/CD']
      },
      {
        order: 3,
        title: 'Containerization',
        description: 'Master Docker and container technologies.',
        duration: '6-8 weeks',
        courses: [
          { title: 'Docker Mastery', provider: 'Udemy', url: 'https://udemy.com' },
          { title: 'Kubernetes', provider: 'CNCF', url: 'https://cncf.io' }
        ],
        certifications: ['Docker Certification', 'CKA'],
        projects: ['Containerize apps', 'K8s cluster'],
        milestones: ['Build Docker images', 'Deploy to K8s']
      },
      {
        order: 4,
        title: 'Cloud & Infrastructure',
        description: 'Learn cloud platforms and infrastructure as code.',
        duration: '6-8 weeks',
        courses: [
          { title: 'AWS for DevOps', provider: 'AWS', url: 'https://aws.amazon.com' },
          { title: 'Terraform Course', provider: 'HashiCorp', url: 'https://terraform.io' }
        ],
        certifications: ['AWS DevOps Engineer', 'Terraform Associate'],
        projects: ['Cloud infrastructure', 'IaC templates'],
        milestones: ['Deploy to cloud', 'Use Terraform']
      },
      {
        order: 5,
        title: 'Monitoring & Security',
        description: 'Implement monitoring, logging, and security practices.',
        duration: '4-6 weeks',
        courses: [
          { title: 'Monitoring with Prometheus', provider: 'Prometheus', url: 'https://prometheus.io' },
          { title: 'DevSecOps', provider: 'SANS', url: 'https://sans.org' }
        ],
        certifications: ['CKA', 'Observability Certification'],
        projects: ['Monitoring dashboard', 'Security pipeline'],
        milestones: ['Set up monitoring', 'Implement security']
      }
    ]
  }
};

// @desc    Generate AI roadmap
// @route   POST /api/roadmap/generate
const generateRoadmap = async (req, res) => {
  try {
    const { domain, skills, interests, educationLevel, careerGoals } = req.body;

    if (!domain || !roadmapTemplates[domain]) {
      return res.status(400).json({ message: 'Invalid career domain' });
    }

    const template = roadmapTemplates[domain];
    
    // Create personalized roadmap based on user profile
    const roadmap = new Roadmap({
      userId: req.user._id,
      domain,
      title: `${template.domain} Career Roadmap`,
      stages: template.stages.map(stage => ({
        ...stage,
        // Personalize description based on education level
        description: educationLevel === 'beginner' 
          ? `Beginner-friendly: ${stage.description}`
          : stage.description
      }))
    });

    const savedRoadmap = await roadmap.save();

    // Update user's progress to reference this roadmap
    await User.findByIdAndUpdate(req.user._id, {
      'progress.roadmapId': savedRoadmap._id,
      careerDomain: domain,
      skills: skills || [],
      interests: interests || [],
      educationLevel: educationLevel || '',
      careerGoals: careerGoals || ''
    });

    res.status(201).json(savedRoadmap);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get roadmap by ID
// @route   GET /api/roadmap/:id
const getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    if (roadmap) {
      res.json(roadmap);
    } else {
      res.status(404).json({ message: 'Roadmap not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's roadmaps
// @route   GET /api/roadmap/user/:userId
const getUserRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(roadmaps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all career domains
// @route   GET /api/roadmap/domains
const getDomains = async (req, res) => {
  const domains = Object.keys(roadmapTemplates).map(key => ({
    id: key,
    name: roadmapTemplates[key].domain,
    stages: roadmapTemplates[key].stages.length
  }));
  res.json(domains);
};

module.exports = {
  generateRoadmap,
  getRoadmap,
  getUserRoadmaps,
  getDomains
};
