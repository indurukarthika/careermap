import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  Sparkles, 
  CheckCircle, 
  Clock, 
  ChevronDown, 
  ChevronUp,
  BookOpen,
  Award,
  Code,
  Target,
  ArrowRight,
  RefreshCw
} from 'lucide-react';

const Roadmap = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [expandedStage, setExpandedStage] = useState(null);
  const [domains, setDomains] = useState([]);

  useEffect(() => {
    fetchDomains();
    if (user?.progress?.roadmapId) {
      fetchRoadmap();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchDomains = async () => {
    try {
      const response = await api.get('/roadmap/domains');
      setDomains(response.data);
    } catch (error) {
      console.error('Error fetching domains:', error);
    }
  };

  const fetchRoadmap = async () => {
    try {
      if (user?.progress?.roadmapId) {
        const response = await api.get(`/roadmap/${user.progress.roadmapId}`);
        setRoadmap(response.data);
      }
    } catch (error) {
      console.error('Error fetching roadmap:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateRoadmap = async (domain) => {
    setGenerating(true);
    try {
      const response = await api.post('/roadmap/generate', {
        domain,
        skills: user?.skills || [],
        interests: user?.interests || [],
        educationLevel: user?.educationLevel || 'bachelors',
        careerGoals: user?.careerGoals || ''
      });
      
      setRoadmap(response.data);
      
      // Update user progress
      const updatedUser = await api.get('/auth/me');
      updateUser(updatedUser.data);
      
    } catch (error) {
      console.error('Error generating roadmap:', error);
    } finally {
      setGenerating(false);
    }
  };

  const toggleStage = (index) => {
    setExpandedStage(expandedStage === index ? null : index);
  };

  const isStageCompleted = (order) => {
    return user?.progress?.completedStages?.includes(order);
  };

  const progress = roadmap 
    ? Math.round(((user?.progress?.completedStages?.length || 0) / roadmap.stages.length) * 100)
    : 0;

  return (
    <div className="page" style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Your Career Roadmap</h1>
          <p>AI-generated personalized learning path to achieve your career goals</p>
        </div>

        {loading ? (
          <div className="flex-center" style={{ minHeight: '400px' }}>
            <div className="spinner"></div>
          </div>
        ) : !roadmap ? (
          /* Domain Selection */
          <div className="card animate-fadeIn">
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <Sparkles size={48} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
              <h2>Choose Your Career Path</h2>
              <p className="text-secondary">
                Select a domain and we'll generate your personalized roadmap
              </p>
            </div>
            
            <div className="grid grid-4">
              {domains.map((domain) => (
                <button
                  key={domain.id}
                  className="card"
                  style={{ 
                    cursor: 'pointer',
                    textAlign: 'center',
                    border: '2px solid transparent'
                  }}
                  onClick={() => generateRoadmap(domain.id)}
                  disabled={generating}
                >
                  <Target size={32} style={{ color: 'var(--primary)', marginBottom: '0.75rem' }} />
                  <h4>{domain.name}</h4>
                  <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
                    {domain.stages} stages
                  </p>
                </button>
              ))}
            </div>
            
            {generating && (
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <div className="spinner" style={{ margin: '0 auto' }}></div>
                <p className="text-secondary mt-2">Generating your personalized roadmap...</p>
              </div>
            )}
          </div>
        ) : (
          /* Roadmap Display */
          <div>
            {/* Progress Header */}
            <div className="card animate-fadeIn" style={{ marginBottom: '2rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                marginBottom: '1rem'
              }}>
                <div>
                  <h3>{roadmap.title}</h3>
                  <p className="text-secondary">{roadmap.stages.length} Learning Stages</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)' }}>
                    {progress}%
                  </div>
                  <p className="text-secondary">Complete</p>
                </div>
              </div>
              
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginTop: '1rem'
              }}>
                <button 
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setRoadmap(null);
                    updateUser({ ...user, progress: { ...user.progress, roadmapId: null } });
                  }}
                >
                  <RefreshCw size={16} /> Generate New
                </button>
                <Link to="/dashboard" className="btn btn-primary btn-sm">
                  Go to Dashboard <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Timeline */}
            <div style={{ position: 'relative' }}>
              {/* Vertical Line */}
              <div style={{
                position: 'absolute',
                left: '24px',
                top: '0',
                bottom: '0',
                width: '2px',
                background: 'var(--border)'
              }} />

              {/* Stages */}
              {roadmap.stages.map((stage, index) => (
                <div 
                  key={index}
                  className="animate-fadeIn"
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    marginBottom: '1.5rem'
                  }}
                >
                  <div style={{ 
                    display: 'flex', 
                    gap: '1rem',
                    position: 'relative'
                  }}>
                    {/* Stage Number Circle */}
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: isStageCompleted(stage.order) ? 'var(--success)' : 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      zIndex: 1,
                      border: '3px solid var(--dark)'
                    }}>
                      {isStageCompleted(stage.order) ? (
                        <CheckCircle size={24} color="white" />
                      ) : (
                        <span style={{ fontWeight: 700, color: 'white' }}>{stage.order}</span>
                      )}
                    </div>
                    
                    {/* Stage Card */}
                    <div className="card" style={{ flex: 1, cursor: 'pointer' }} onClick={() => toggleStage(index)}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between'
                      }}>
                        <div>
                          <h3 style={{ marginBottom: '0.25rem' }}>{stage.title}</h3>
                          <p className="text-secondary" style={{ fontSize: '0.875rem' }}>
                            {stage.description}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span className="tag">
                            <Clock size={12} /> {stage.duration}
                          </span>
                          {expandedStage === index ? (
                            <ChevronUp size={20} />
                          ) : (
                            <ChevronDown size={20} />
                          )}
                        </div>
                      </div>
                      
                      {/* Expanded Content */}
                      {expandedStage === index && (
                        <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                          {/* Courses */}
                          <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                              <BookOpen size={18} /> Recommended Courses
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              {stage.courses?.map((course, i) => (
                                <a 
                                  key={i}
                                  href={course.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="tag"
                                  style={{ justifyContent: 'space-between' }}
                                >
                                  <span>{course.title}</span>
                                  <span className="text-muted">{course.provider}</span>
                                </a>
                              ))}
                            </div>
                          </div>
                          
                          {/* Certifications */}
                          <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                              <Award size={18} /> Certifications
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                              {stage.certifications?.map((cert, i) => (
                                <span key={i} className="tag tag-primary">{cert}</span>
                              ))}
                            </div>
                          </div>
                          
                          {/* Projects */}
                          <div style={{ marginBottom: '1.5rem' }}>
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                              <Code size={18} /> Projects
                            </h4>
                            <ul style={{ listStyle: 'none' }}>
                              {stage.projects?.map((project, i) => (
                                <li key={i} style={{ 
                                  padding: '0.5rem 0',
                                  borderBottom: '1px solid var(--border)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '0.5rem'
                                }}>
                                  <CheckCircle size={14} style={{ color: 'var(--success)' }} />
                                  {project}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          {/* Milestones */}
                          <div>
                            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                              <Target size={18} /> Milestones
                            </h4>
                            <ul style={{ listStyle: 'none' }}>
                              {stage.milestones?.map((milestone, i) => (
                                <li key={i} style={{ 
                                  padding: '0.5rem 0',
                                  color: 'var(--text-secondary)'
                                }}>
                                  🎯 {milestone}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Roadmap;
