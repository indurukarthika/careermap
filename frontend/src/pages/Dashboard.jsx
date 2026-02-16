import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  TrendingUp, 
  Target, 
  BookOpen, 
  Briefcase, 
  Award,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle
} from 'lucide-react';

const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const fetchRoadmap = async () => {
    try {
      if (user?.progress?.roadmapId) {
        const response = await api.get(`/roadmap/${user.progress.roadmapId}`);
        setRoadmap(response.data);
        
        // Calculate progress
        const completedStages = user.progress?.completedStages?.length || 0;
        const totalStages = response.data.stages?.length || 1;
        setProgress(Math.round((completedStages / totalStages) * 100));
      }
    } catch (error) {
      console.error('Error fetching roadmap:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRoadmap = async () => {
    navigate('/roadmap');
  };

  const stats = [
    {
      icon: <Target size={24} />,
      label: 'Career Domain',
      value: user?.careerDomain ? user.careerDomain.replace('-', ' ').toUpperCase() : 'Not set',
      color: 'var(--primary)'
    },
    {
      icon: <BookOpen size={24} />,
      label: 'Skills',
      value: user?.skills?.length || 0,
      color: 'var(--success)'
    },
    {
      icon: <TrendingUp size={24} />,
      label: 'Progress',
      value: `${progress}%`,
      color: 'var(--secondary)'
    },
    {
      icon: <Award size={24} />,
      label: 'Completed',
      value: user?.progress?.completedStages?.length || 0,
      color: 'var(--danger)'
    }
  ];

  const quickActions = [
    { 
      title: 'Generate Roadmap', 
      description: 'Create your personalized AI career path',
      icon: <Sparkles size={20} />,
      link: '/roadmap',
      color: 'var(--primary)'
    },
    { 
      title: 'Build Resume', 
      description: 'Create a professional resume with AI',
      icon: <BookOpen size={20} />,
      link: '/resume',
      color: 'var(--success)'
    },
    { 
      title: 'Find Jobs', 
      description: 'Browse job opportunities',
      icon: <Briefcase size={20} />,
      link: '/jobs',
      color: 'var(--secondary)'
    },
    { 
      title: 'Career Chat', 
      description: 'Get AI career guidance',
      icon: <Target size={20} />,
      link: '/chatbot',
      color: 'var(--danger)'
    }
  ];

  return (
    <div className="page" style={{ paddingTop: '100px' }}>
      <div className="container">
        {/* Welcome Header */}
        <div className="animate-fadeIn" style={{ marginBottom: '2rem' }}>
          <h1>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-secondary">Here's your career progress overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-4" style={{ marginBottom: '2rem' }}>
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className="card animate-fadeIn"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <span className="text-secondary">{stat.label}</span>
                <div style={{ color: stat.color }}>{stat.icon}</div>
              </div>
              <div style={{ 
                fontSize: '1.75rem', 
                fontWeight: 700,
                color: stat.color
              }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Section */}
        <div className="card animate-fadeIn" style={{ marginBottom: '2rem', animationDelay: '0.4s' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            marginBottom: '1rem'
          }}>
            <h3>Your Progress</h3>
            <span className="text-secondary">{progress}% Complete</span>
          </div>
          
          <div className="progress-bar" style={{ marginBottom: '1rem' }}>
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          
          {roadmap?.stages?.length > 0 && (
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              {roadmap.stages.slice(0, 3).map((stage, i) => (
                <div 
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 0.75rem',
                    background: 'var(--dark-tertiary)',
                    borderRadius: '6px',
                    fontSize: '0.875rem'
                  }}
                >
                  {user?.progress?.completedStages?.includes(stage.order) ? (
                    <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                  ) : (
                    <Clock size={14} style={{ color: 'var(--text-muted)' }} />
                  )}
                  <span className={user?.progress?.completedStages?.includes(stage.order) ? 'text-success' : ''}>
                    Stage {stage.order}
                  </span>
                </div>
              ))}
              {roadmap.stages.length > 3 && (
                <span className="text-muted" style={{ padding: '0.5rem' }}>
                  +{roadmap.stages.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Current Roadmap */}
        {!loading && roadmap ? (
          <div className="card animate-fadeIn" style={{ marginBottom: '2rem', animationDelay: '0.5s' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginBottom: '1rem'
            }}>
              <h3>Your Current Roadmap</h3>
              <Link to="/roadmap" className="btn btn-secondary btn-sm">
                View Full <ArrowRight size={16} />
              </Link>
            </div>
            
            <div style={{
              padding: '1rem',
              background: 'rgba(99, 102, 241, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(99, 102, 241, 0.3)'
            }}>
              <h4 style={{ marginBottom: '0.5rem' }}>{roadmap.title}</h4>
              <p className="text-secondary">{roadmap.stages?.length} stages to complete</p>
            </div>
            
            <div style={{ marginTop: '1rem' }}>
              {roadmap.stages?.[0] && (
                <div>
                  <h4 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Next Up:</h4>
                  <div className="card" style={{ 
                    padding: '1rem',
                    border: '1px solid var(--primary)',
                    background: 'rgba(99, 102, 241, 0.05)'
                  }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>
                      {roadmap.stages[0].title}
                    </div>
                    <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
                      {roadmap.stages[0].description}
                    </p>
                    <span className="tag mt-1" style={{ display: 'inline-flex' }}>
                      <Clock size={12} /> {roadmap.stages[0].duration}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="card animate-fadeIn" style={{ marginBottom: '2rem', animationDelay: '0.5s' }}>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <Sparkles size={48} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
              <h3>Start Your Career Journey</h3>
              <p className="text-secondary mt-1 mb-2">
                Generate your personalized AI roadmap and begin learning
              </p>
              <button className="btn btn-primary" onClick={handleGenerateRoadmap}>
                Generate My Roadmap <Sparkles size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <h3 style={{ marginBottom: '1rem' }}>Quick Actions</h3>
        <div className="grid grid-4">
          {quickActions.map((action, i) => (
            <Link 
              key={i} 
              to={action.link}
              className="card animate-fadeIn"
              style={{ 
                animationDelay: `${0.6 + i * 0.1}s`,
                textDecoration: 'none'
              }}
            >
              <div style={{ 
                color: action.color,
                marginBottom: '0.75rem'
              }}>
                {action.icon}
              </div>
              <h4 style={{ marginBottom: '0.25rem' }}>{action.title}</h4>
              <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
                {action.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
