import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  User, 
  Target, 
  GraduationCap, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Sparkles
} from 'lucide-react';

const ProfileSetup = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    skills: user?.skills || [],
    interests: user?.interests || [],
    educationLevel: user?.educationLevel || '',
    careerGoals: user?.careerGoals || '',
    careerDomain: user?.careerDomain || ''
  });

  const [skillInput, setSkillInput] = useState('');

  const careerDomains = [
    { id: 'data-science', name: 'Data Science' },
    { id: 'web-development', name: 'Web Development' },
    { id: 'ai-engineer', name: 'AI Engineer' },
    { id: 'cybersecurity', name: 'Cybersecurity' },
    { id: 'product-manager', name: 'Product Manager' },
    { id: 'cloud-computing', name: 'Cloud Computing' },
    { id: 'mobile-development', name: 'Mobile Development' },
    { id: 'devops', name: 'DevOps' }
  ];

  const interestOptions = [
    'Programming', 'Data Analysis', 'Design', 'Business', 
    'Marketing', 'Research', 'Management', 'Security',
    'Cloud', 'AI/ML', 'Mobile', 'Web'
  ];

  const educationLevels = [
    { id: 'high-school', name: 'High School' },
    { id: 'bachelors', name: "Bachelor's Degree" },
    { id: 'masters', name: "Master's Degree" },
    { id: 'phd', name: 'PhD' },
    { id: 'bootcamp', name: 'Coding Bootcamp' },
    { id: 'self-taught', name: 'Self-Taught' }
  ];

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skill)
    });
  };

  const toggleInterest = (interest) => {
    if (formData.interests.includes(interest)) {
      setFormData({
        ...formData,
        interests: formData.interests.filter(i => i !== interest)
      });
    } else {
      setFormData({
        ...formData,
        interests: [...formData.interests, interest]
      });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await api.put('/users/interests', formData);
      updateUser(formData);
      navigate('/roadmap');
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const steps = [
    { number: 1, icon: <User size={20} />, title: 'Skills' },
    { number: 2, icon: <Target size={20} />, title: 'Interests' },
    { number: 3, icon: <GraduationCap size={20} />, title: 'Education' },
    { number: 4, icon: <Sparkles size={20} />, title: 'Goals' }
  ];

  return (
    <div className="page" style={{ paddingTop: '100px' }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        <div className="page-header">
          <h1>Set Up Your Profile</h1>
          <p>Tell us about yourself so we can create your personalized career roadmap</p>
        </div>

        {/* Progress Steps */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '0.5rem',
          marginBottom: '2rem'
        }}>
          {steps.map((s) => (
            <div 
              key={s.number}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: step >= s.number ? 'var(--primary)' : 'var(--dark-secondary)',
                border: `2px solid ${step >= s.number ? 'var(--primary)' : 'var(--border)'}`,
                color: step >= s.number ? 'white' : 'var(--text-muted)',
                transition: 'all 0.3s ease'
              }}>
                {step > s.number ? <CheckCircle size={20} /> : s.icon}
              </div>
              {s.number < 4 && (
                <div style={{
                  width: '40px',
                  height: '2px',
                  background: step > s.number ? 'var(--primary)' : 'var(--border)'
                }} />
              )}
            </div>
          ))}
        </div>

        <div className="card animate-fadeIn">
          {/* Step 1: Skills */}
          {step === 1 && (
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>What skills do you have?</h2>
              <p className="text-secondary mb-3">Add your current skills (press Enter to add)</p>
              
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Type a skill and press Enter"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                />
                <button type="button" className="btn btn-primary" onClick={addSkill}>
                  Add
                </button>
              </div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {formData.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="tag tag-primary"
                    style={{ cursor: 'pointer' }}
                    onClick={() => removeSkill(skill)}
                  >
                    {skill} ✕
                  </span>
                ))}
              </div>
              
              {formData.skills.length === 0 && (
                <p className="text-muted" style={{ textAlign: 'center', marginTop: '1rem' }}>
                  No skills added yet. Examples: Python, JavaScript, Excel, Design...
                </p>
              )}
            </div>
          )}

          {/* Step 2: Interests */}
          {step === 2 && (
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>What interests you?</h2>
              <p className="text-secondary mb-3">Select all that apply</p>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    className={`tag ${formData.interests.includes(interest) ? 'tag-primary' : ''}`}
                    onClick={() => toggleInterest(interest)}
                    style={{ cursor: 'pointer', fontSize: '1rem', padding: '0.5rem 1rem' }}
                  >
                    {formData.interests.includes(interest) && <CheckCircle size={16} />}
                    {interest}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Education & Career Domain */}
          {step === 3 && (
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>Your Background</h2>
              <p className="text-secondary mb-3">Tell us about your education and career path</p>
              
              <div className="form-group">
                <label className="form-label">Education Level</label>
                <select
                  className="form-select"
                  value={formData.educationLevel}
                  onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value })}
                >
                  <option value="">Select your education level</option>
                  {educationLevels.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Choose Your Career Path</label>
                <select
                  className="form-select"
                  value={formData.careerDomain}
                  onChange={(e) => setFormData({ ...formData, careerDomain: e.target.value })}
                >
                  <option value="">Select a career domain</option>
                  {careerDomains.map((domain) => (
                    <option key={domain.id} value={domain.id}>
                      {domain.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Career Goals */}
          {step === 4 && (
            <div>
              <h2 style={{ marginBottom: '0.5rem' }}>Your Career Goals</h2>
              <p className="text-secondary mb-3">What do you want to achieve?</p>
              
              <div className="form-group">
                <textarea
                  className="form-textarea"
                  placeholder="Describe your career goals, dream job, or what you want to accomplish..."
                  value={formData.careerGoals}
                  onChange={(e) => setFormData({ ...formData, careerGoals: e.target.value })}
                  rows={5}
                />
              </div>
              
              <div style={{ 
                padding: '1rem', 
                background: 'rgba(99, 102, 241, 0.1)', 
                borderRadius: '8px',
                border: '1px solid rgba(99, 102, 241, 0.3)'
              }}>
                <h4 style={{ marginBottom: '0.5rem' }}>Your Profile Summary</h4>
                <p className="text-secondary">
                  Skills: {formData.skills.join(', ') || 'None added'}<br />
                  Interests: {formData.interests.join(', ') || 'None selected'}<br />
                  Career: {careerDomains.find(d => d.id === formData.careerDomain)?.name || 'Not selected'}
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            marginTop: '2rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border)'
          }}>
            {step > 1 ? (
              <button className="btn btn-secondary" onClick={prevStep}>
                <ArrowLeft size={18} /> Back
              </button>
            ) : (
              <div></div>
            )}
            
            {step < 4 ? (
              <button className="btn btn-primary" onClick={nextStep}>
                Continue <ArrowRight size={18} />
              </button>
            ) : (
              <button 
                className="btn btn-primary" 
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner" style={{ width: '18px', height: '18px' }}></span>
                    Generating Roadmap...
                  </>
                ) : (
                  <>
                    Generate My Roadmap <Sparkles size={18} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
