import { useState } from 'react';
import { 
  BookOpen, 
  Video, 
  Lightbulb, 
  Filter,
  ExternalLink,
  Play,
  Quote
} from 'lucide-react';

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All', icon: <BookOpen size={18} /> },
    { id: 'career-tips', name: 'Career Tips', icon: <Lightbulb size={18} /> },
    { id: 'learning', name: 'Learning', icon: <BookOpen size={18} /> },
    { id: 'motivation', name: 'Motivation', icon: <Lightbulb size={18} /> }
  ];

  const articles = [
    {
      category: 'career-tips',
      title: 'How to Land Your First Tech Job in 2024',
      excerpt: 'Essential strategies for beginners entering the tech industry, from resume building to interview preparation.',
      readTime: '8 min read',
      image: '🚀'
    },
    {
      category: 'learning',
      title: 'Best Free Resources to Learn Programming',
      excerpt: 'A comprehensive guide to free online courses, tutorials, and practice platforms for aspiring developers.',
      readTime: '12 min read',
      image: '💻'
    },
    {
      category: 'career-tips',
      title: 'Building a Strong Portfolio That Gets You Hired',
      excerpt: 'Tips on creating impressive portfolio projects that showcase your skills to potential employers.',
      readTime: '10 min read',
      image: '📁'
    },
    {
      category: 'learning',
      title: 'Data Science Career Path: A Complete Guide',
      excerpt: 'Everything you need to know about starting a career in data science, from skills to job prospects.',
      readTime: '15 min read',
      image: '📊'
    },
    {
      category: 'motivation',
      title: 'Overcoming Imposter Syndrome in Tech',
      excerpt: 'Understanding and dealing with imposter syndrome as a developer or tech professional.',
      readTime: '6 min read',
      image: '🧠'
    },
    {
      category: 'career-tips',
      title: 'Remote Work: Tips for Success',
      excerpt: 'How to stay productive and maintain work-life balance while working remotely.',
      readTime: '7 min read',
      image: '🏠'
    }
  ];

  const videos = [
    {
      title: 'How I Learned to Code in 6 Months',
      duration: '12:34',
      views: '50K views',
      thumbnail: '🎥'
    },
    {
      title: 'Day in the Life of a Software Engineer',
      duration: '15:20',
      views: '120K views',
      thumbnail: '💼'
    },
    {
      title: 'How to Prepare for Technical Interviews',
      duration: '20:45',
      views: '85K views',
      thumbnail: '📝'
    }
  ];

  const quotes = [
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs"
    },
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill"
    },
    {
      text: "The future belongs to those who believe in the beauty of their dreams.",
      author: "Eleanor Roosevelt"
    },
    {
      text: "It does not matter how slowly you go as long as you do not stop.",
      author: "Confucius"
    }
  ];

  const filteredArticles = activeCategory === 'all' 
    ? articles 
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="page" style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="page-header">
          <h1>Career Resources</h1>
          <p>Guides, articles, and motivational content to boost your career</p>
        </div>

        {/* Categories */}
        <div className="card animate-fadeIn" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`btn ${activeCategory === cat.id ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.icon}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Articles */}
        <h2 style={{ marginBottom: '1rem' }}>📚 Featured Articles</h2>
        <div className="grid grid-3" style={{ marginBottom: '3rem' }}>
          {filteredArticles.map((article, i) => (
            <div 
              key={i}
              className="card animate-fadeIn"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                {article.image}
              </div>
              <span className="tag" style={{ marginBottom: '0.5rem' }}>
                {article.category}
              </span>
              <h3 style={{ marginBottom: '0.5rem' }}>{article.title}</h3>
              <p className="text-secondary" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                {article.excerpt}
              </p>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border)'
              }}>
                <span className="text-muted" style={{ fontSize: '0.875rem' }}>
                  {article.readTime}
                </span>
                <a href="#" className="btn btn-sm btn-outline">
                  Read More <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Videos */}
        <h2 style={{ marginBottom: '1rem' }}>🎬 Video Resources</h2>
        <div className="grid grid-3" style={{ marginBottom: '3rem' }}>
          {videos.map((video, i) => (
            <div 
              key={i}
              className="card animate-fadeIn"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div style={{
                aspectRatio: '16/9',
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--dark-secondary) 100%)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
                fontSize: '3rem',
                cursor: 'pointer'
              }}>
                {video.thumbnail}
              </div>
              <h4 style={{ marginBottom: '0.25rem' }}>{video.title}</h4>
              <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                <span>{video.duration}</span>
                <span>{video.views}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Motivational Quotes */}
        <h2 style={{ marginBottom: '1rem' }}>💭 Daily Motivation</h2>
        <div className="grid grid-2">
          {quotes.map((quote, i) => (
            <div 
              key={i}
              className="card animate-fadeIn"
              style={{ 
                animationDelay: `${i * 0.1}s`,
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)'
              }}
            >
              <Quote size={24} style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
              <p style={{ 
                fontSize: '1.125rem', 
                fontStyle: 'italic', 
                marginBottom: '1rem',
                color: 'var(--text-primary)'
              }}>
                "{quote.text}"
              </p>
              <p className="text-secondary">— {quote.author}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;
