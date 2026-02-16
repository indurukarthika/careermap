import { useState, useEffect } from 'react';
import api from '../services/api';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Clock, 
  ExternalLink,
  Filter,
  Heart,
  Building2
} from 'lucide-react';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [domainFilter, setDomainFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  useEffect(() => {
    fetchJobs();
  }, [domainFilter, typeFilter]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (domainFilter !== 'all') params.append('domain', domainFilter);
      if (typeFilter !== 'all') params.append('type', typeFilter);
      
      const response = await api.get(`/jobs?${params.toString()}`);
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const domains = [
    { id: 'all', name: 'All Domains' },
    { id: 'data-science', name: 'Data Science' },
    { id: 'web-development', name: 'Web Development' },
    { id: 'ai-engineer', name: 'AI Engineering' },
    { id: 'cybersecurity', name: 'Cybersecurity' },
    { id: 'product-manager', name: 'Product Manager' },
    { id: 'cloud-computing', name: 'Cloud Computing' },
    { id: 'mobile-development', name: 'Mobile Development' },
    { id: 'devops', name: 'DevOps' }
  ];

  const jobTypes = [
    { id: 'all', name: 'All Types' },
    { id: 'full-time', name: 'Full Time' },
    { id: 'part-time', name: 'Part Time' },
    { id: 'internship', name: 'Internship' },
    { id: 'contract', name: 'Contract' }
  ];

  const getTypeColor = (type) => {
    switch (type) {
      case 'full-time': return 'var(--success)';
      case 'internship': return 'var(--primary)';
      case 'part-time': return 'var(--secondary)';
      case 'contract': return 'var(--warning)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div className="page" style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Job Opportunities</h1>
          <p>Find your dream job or internship in tech</p>
        </div>

        {/* Search and Filters */}
        <div className="card animate-fadeIn" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {/* Search */}
            <div style={{ flex: '1', minWidth: '250px', position: 'relative' }}>
              <Search size={18} style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }} />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: '2.75rem' }}
                placeholder="Search jobs by title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Domain Filter */}
            <select
              className="form-select"
              style={{ width: 'auto', minWidth: '180px' }}
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
            >
              {domains.map(domain => (
                <option key={domain.id} value={domain.id}>
                  {domain.name}
                </option>
              ))}
            </select>
            
            {/* Type Filter */}
            <select
              className="form-select"
              style={{ width: 'auto', minWidth: '150px' }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              {jobTypes.map(type => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Jobs List */}
        {loading ? (
          <div className="flex-center" style={{ minHeight: '300px' }}>
            <div className="spinner"></div>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="card text-center" style={{ padding: '3rem' }}>
            <Briefcase size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
            <h3>No jobs found</h3>
            <p className="text-secondary">Try adjusting your filters or search terms</p>
          </div>
        ) : (
          <div className="grid grid-2">
            {filteredJobs.map((job, i) => (
              <div 
                key={i} 
                className="card animate-fadeIn"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <h3 style={{ marginBottom: '0.25rem' }}>{job.title}</h3>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.5rem',
                      color: 'var(--text-secondary)'
                    }}>
                      <Building2 size={16} />
                      <span>{job.company}</span>
                    </div>
                  </div>
                  <span 
                    className="tag"
                    style={{ 
                      background: `${getTypeColor(job.type)}20`,
                      color: getTypeColor(job.type),
                      border: `1px solid ${getTypeColor(job.type)}`
                    }}
                  >
                    {job.type}
                  </span>
                </div>
                
                <p className="text-secondary" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                  {job.description.length > 150 
                    ? `${job.description.substring(0, 150)}...` 
                    : job.description}
                </p>
                
                <div style={{ 
                  display: 'flex', 
                  flexWrap: 'wrap', 
                  gap: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  {job.requirements?.slice(0, 4).map((req, j) => (
                    <span key={j} className="tag">{req}</span>
                  ))}
                  {job.requirements?.length > 4 && (
                    <span className="tag">+{job.requirements.length - 4} more</span>
                  )}
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border)'
                }}>
                  <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={14} /> {job.location}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={14} /> {new Date(job.postedAt).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-secondary btn-sm">
                      <Heart size={14} />
                    </button>
                    <a 
                      href={job.applyUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Apply <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
