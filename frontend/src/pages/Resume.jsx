import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  FileText, 
  Sparkles, 
  Download, 
  Plus, 
  Trash2,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Save
} from 'lucide-react';

const Resume = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('personal');
  const [generating, setGenerating] = useState(false);
  const [resumeData, setResumeData] = useState({
    personal: {
      name: user?.name || '',
      email: user?.email || '',
      phone: '',
      location: '',
      linkedin: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: user?.skills || [],
    certifications: [],
    languages: []
  });

  const [newExperience, setNewExperience] = useState({
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    description: ''
  });

  const addExperience = () => {
    if (newExperience.company && newExperience.position) {
      setResumeData({
        ...resumeData,
        experience: [...resumeData.experience, newExperience]
      });
      setNewExperience({
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        description: ''
      });
    }
  };

  const removeExperience = (index) => {
    setResumeData({
      ...resumeData,
      experience: resumeData.experience.filter((_, i) => i !== index)
    });
  };

  const generateWithAI = async () => {
    setGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setResumeData({
        ...resumeData,
        personal: {
          ...resumeData.personal,
          summary: `Results-driven ${user?.careerDomain?.replace('-', ' ') || 'professional'} with ${user?.skills?.length || 0} skills and a passion for delivering innovative solutions. Experienced in ${user?.interests?.slice(0, 3).join(', ') || 'collaborative environments'}. Committed to continuous learning and professional growth.`
        }
      });
      setGenerating(false);
    }, 2000);
  };

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: <User size={18} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={18} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={18} /> },
    { id: 'skills', label: 'Skills', icon: <Award size={18} /> },
    { id: 'certifications', label: 'Certifications', icon: <Award size={18} /> }
  ];

  return (
    <div className="page" style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Resume Builder</h1>
          <p>Create a professional resume with AI-powered suggestions</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
          {/* Sidebar */}
          <div>
            <div className="card animate-fadeIn">
              <h3 style={{ marginBottom: '1rem' }}>Resume Sections</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {sections.map((section) => (
                  <button
                    key={section.id}
                    className={`btn ${activeSection === section.id ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => setActiveSection(section.id)}
                  >
                    {section.icon}
                    {section.label}
                  </button>
                ))}
              </div>
              
              <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
                <button 
                  className="btn btn-primary w-full"
                  onClick={generateWithAI}
                  disabled={generating}
                >
                  {generating ? (
                    <>
                      <span className="spinner" style={{ width: '18px', height: '18px' }}></span>
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      AI Generate
                    </>
                  )}
                </button>
                
                <button className="btn btn-secondary w-full mt-2">
                  <Download size={18} />
                  Export PDF
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            <div className="card animate-fadeIn">
              {/* Personal Info Section */}
              {activeSection === 'personal' && (
                <div>
                  <h2 style={{ marginBottom: '1.5rem' }}>Personal Information</h2>
                  
                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={resumeData.personal.name}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personal: { ...resumeData.personal, name: e.target.value }
                        })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-input"
                        value={resumeData.personal.email}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personal: { ...resumeData.personal, email: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-2">
                    <div className="form-group">
                      <label className="form-label">Phone</label>
                      <input
                        type="tel"
                        className="form-input"
                        placeholder="+1 234 567 8900"
                        value={resumeData.personal.phone}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personal: { ...resumeData.personal, phone: e.target.value }
                        })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="City, Country"
                        value={resumeData.personal.location}
                        onChange={(e) => setResumeData({
                          ...resumeData,
                          personal: { ...resumeData.personal, location: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">LinkedIn Profile</label>
                    <input
                      type="url"
                      className="form-input"
                      placeholder="https://linkedin.com/in/username"
                      value={resumeData.personal.linkedin}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personal: { ...resumeData.personal, linkedin: e.target.value }
                      })}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Professional Summary</label>
                    <textarea
                      className="form-textarea"
                      rows={4}
                      placeholder="Write a brief summary of your professional background..."
                      value={resumeData.personal.summary}
                      onChange={(e) => setResumeData({
                        ...resumeData,
                        personal: { ...resumeData.personal, summary: e.target.value }
                      })}
                    />
                  </div>
                </div>
              )}

              {/* Experience Section */}
              {activeSection === 'experience' && (
                <div>
                  <h2 style={{ marginBottom: '1.5rem' }}>Work Experience</h2>
                  
                  {resumeData.experience.map((exp, i) => (
                    <div 
                      key={i}
                      className="card"
                      style={{ 
                        marginBottom: '1rem', 
                        padding: '1rem',
                        background: 'var(--dark-tertiary)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div>
                          <h4>{exp.position}</h4>
                          <p className="text-secondary">{exp.company}</p>
                          <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                            {exp.startDate} - {exp.endDate || 'Present'}
                          </p>
                        </div>
                        <button 
                          className="btn btn-secondary btn-sm"
                          onClick={() => removeExperience(i)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <div style={{ 
                    padding: '1rem', 
                    background: 'var(--dark-secondary)', 
                    borderRadius: '8px',
                    marginTop: '1rem'
                  }}>
                    <h4 style={{ marginBottom: '1rem' }}>Add Experience</h4>
                    <div className="grid grid-2">
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Company"
                        value={newExperience.company}
                        onChange={(e) => setNewExperience({...newExperience, company: e.target.value})}
                      />
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Position"
                        value={newExperience.position}
                        onChange={(e) => setNewExperience({...newExperience, position: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-2 mt-2">
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Start Date"
                        value={newExperience.startDate}
                        onChange={(e) => setNewExperience({...newExperience, startDate: e.target.value})}
                      />
                      <input
                        type="text"
                        className="form-input"
                        placeholder="End Date"
                        value={newExperience.endDate}
                        onChange={(e) => setNewExperience({...newExperience, endDate: e.target.value})}
                      />
                    </div>
                    <textarea
                      className="form-textarea mt-2"
                      rows={2}
                      placeholder="Description"
                      value={newExperience.description}
                      onChange={(e) => setNewExperience({...newExperience, description: e.target.value})}
                    />
                    <button className="btn btn-primary mt-2" onClick={addExperience}>
                      <Plus size={16} /> Add Experience
                    </button>
                  </div>
                </div>
              )}

              {/* Skills Section */}
              {activeSection === 'skills' && (
                <div>
                  <h2 style={{ marginBottom: '1.5rem' }}>Skills</h2>
                  <p className="text-secondary mb-2">Add your technical and soft skills</p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {resumeData.skills.map((skill, i) => (
                      <span key={i} className="tag tag-primary" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  <div className="form-group mt-3">
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Add a skill and press Enter"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = e.target.value.trim();
                          if (value && !resumeData.skills.includes(value)) {
                            setResumeData({
                              ...resumeData,
                              skills: [...resumeData.skills, value]
                            });
                            e.target.value = '';
                          }
                        }
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Other Sections Placeholder */}
              {(activeSection === 'education' || activeSection === 'certifications') && (
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                  <Award size={48} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
                  <h3>Coming Soon</h3>
                  <p className="text-secondary">
                    This section is being enhanced with AI-powered suggestions
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
