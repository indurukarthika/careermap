import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  Sparkles,
  Lightbulb,
  Briefcase,
  GraduationCap,
  TrendingUp,
  X
} from 'lucide-react';

const Chatbot = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: `Hi${user?.name ? ` ${user.name}` : ''}! 👋 I'm your AI Career Assistant. I'm here to help you with any career-related questions. 

I can help you with:
• Career path recommendations
• Skills to learn for specific roles
• Interview preparation tips
• Resume and portfolio advice
• Industry trends and insights

What would you like to know today?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const quickQuestions = [
    { icon: <Briefcase size={16} />, text: 'What skills do I need for Data Science?' },
    { icon: <GraduationCap size={16} />, text: 'How do I prepare for coding interviews?' },
    { icon: <TrendingUp size={16} />, text: 'What are the trending tech careers?' },
    { icon: <Lightbulb size={16} />, text: 'Give me career advice' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    // Predefined responses based on keywords
    if (lowerQuestion.includes('data science') || lowerQuestion.includes('data scientist')) {
      return `For a career in Data Science, here's what you need to know:

**Essential Skills:**
• Python or R programming
• SQL and database management
• Statistics and probability
• Machine learning algorithms
• Data visualization (Tableau, Power BI)

**Learning Path:**
1. Start with Python/R fundamentals
2. Learn statistics and math
3. Master SQL and databases
4. Study machine learning
5. Build projects and create a portfolio

**Certifications to Consider:**
• Google Data Analytics
• IBM Data Science Professional
• AWS Machine Learning

Would you like me to generate a personalized roadmap for Data Science?`;
    }

    if (lowerQuestion.includes('web developer') || lowerQuestion.includes('web development') || lowerQuestion.includes('frontend') || lowerQuestion.includes('backend')) {
      return `Here's your path to becoming a Web Developer:

**Frontend Skills:**
• HTML5 & CSS3
• JavaScript (ES6+)
• React, Vue, or Angular
• Responsive design
• Git version control

**Backend Skills:**
• Node.js or Python
• REST APIs
• Databases (SQL, MongoDB)
• Authentication & Security

**Recommended Learning Path:**
1. HTML/CSS basics (2-4 weeks)
2. JavaScript fundamentals (4-6 weeks)
3. React.js (6-8 weeks)
4. Backend with Node.js (6-8 weeks)
5. Build full projects for portfolio

Would you like more specific guidance?`;
    }

    if (lowerQuestion.includes('interview') || lowerQuestion.includes('coding interview') || lowerQuestion.includes('prepare')) {
      return `Here's how to prepare for technical interviews:

**Preparation Strategy:**
1. **Data Structures & Algorithms** - Practice arrays, strings, linked lists, trees, graphs, dynamic programming
2. **System Design** - Learn scalability, load balancing, caching
3. **Language Fundamentals** - Be proficient in one language (Python, JavaScript, Java, C++)

**Resources:**
• LeetCode (practice 2-3 problems daily)
• HackerRank
• CodeWars
• "Cracking the Coding Interview" book

**Interview Tips:**
• Think out loud during problem-solving
• Ask clarifying questions
• Test your solution with examples
• Discuss time and space complexity

Would you like practice problems for a specific topic?`;
    }

    if (lowerQuestion.includes('resume') || lowerQuestion.includes('cv')) {
      return `Here's how to create a standout resume:

**Structure:**
1. **Contact Info** - Name, email, phone, LinkedIn, GitHub
2. **Summary** - 2-3 sentences about your experience and goals
3. **Skills** - Technical skills with proficiency levels
4. **Experience** - Use action verbs, quantify achievements
5. **Projects** - Include links to live demos/repos
6. **Education** - Relevant coursework, certifications

**Tips:**
• Keep it to 1-2 pages
• Use ATS-friendly formatting
• Tailor for each application
• Include relevant keywords
• Quantify achievements (e.g., "Improved performance by 40%")

Would you like help building your resume in our Resume Builder?`;
    }

    if (lowerQuestion.includes('salary') || lowerQuestion.includes('salaries') || lowerQuestion.includes('pay')) {
      return `Here's a general salary guide for tech roles (US, entry to mid-level):

**Software Engineer:**
• Entry: $60K - $90K
• Mid-level: $90K - $140K
• Senior: $140K - $200K+

**Data Scientist:**
• Entry: $70K - $100K
• Mid-level: $100K - $150K
• Senior: $150K - $220K

**Web Developer:**
• Entry: $50K - $80K
• Mid-level: $80K - $120K
• Senior: $120K - $180K

**Factors affecting salary:**
• Location (tech hubs = higher)
• Company size
• Your skills and experience
• Negotiation skills

Would you like salary data for a specific role or location?`;
    }

    if (lowerQuestion.includes('ai') || lowerQuestion.includes('machine learning') || lowerQuestion.includes('ml')) {
      return `Here's how to start a career in AI/ML:

**Prerequisites:**
• Strong Python skills
• Linear algebra & statistics
• Basic calculus
• Problem-solving abilities

**Learning Path:**
1. Python & Math foundations (2-3 months)
2. Machine Learning (3-4 months)
3. Deep Learning & Neural Networks (3-4 months)
4. Specialization (NLP, Computer Vision) (2-3 months)

**Key Technologies:**
• TensorFlow, PyTorch
• scikit-learn
• Keras
• Pandas, NumPy

**Portfolio Projects:**
• Image classification
• NLP sentiment analysis
• Recommendation systems
• Chatbots

Would you like a personalized AI roadmap?`;
    }

    // Default response
    return `Thank you for your question! Here's some general career advice:

**Key Success Factors:**
1. **Continuous Learning** - Tech evolves fast; keep upgrading skills
2. **Build Projects** - Create a portfolio that showcases your abilities
3. **Network** - Connect with professionals in your field
4. **Problem-Solving** - Focus on solving real problems
5. **Communication** - Soft skills matter as much as technical skills

**My Recommendations:**
• Start with fundamentals before frameworks
• Contribute to open source
• Join tech communities
• Find a mentor

Feel free to ask more specific questions about:
• Specific career paths
• Skills needed for roles
• Interview preparation
• Resume tips

How can I help you further?`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setLoading(false);
    }, 1000);
  };

  const handleQuickQuestion = (question) => {
    setInput(question);
  };

  return (
    <div className="page" style={{ paddingTop: '100px', height: 'calc(100vh - 80px)' }}>
      <div className="container" style={{ maxWidth: '900px', height: '100%' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 250px', 
          gap: '1.5rem', 
          height: 'calc(100vh - 140px)'
        }}>
          {/* Chat Area */}
          <div className="card animate-fadeIn" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ 
              padding: '1rem 1.5rem', 
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <Bot size={24} style={{ color: 'var(--primary)' }} />
              <div>
                <h3 style={{ margin: 0 }}>AI Career Assistant</h3>
                <span className="text-muted" style={{ fontSize: '0.75rem' }}>Online • Ready to help</span>
              </div>
            </div>

            {/* Messages */}
            <div style={{ 
              flex: 1, 
              overflowY: 'auto', 
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
                  }}
                >
                  {msg.role === 'assistant' && (
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <Bot size={18} color="white" />
                    </div>
                  )}
                  <div style={{
                    maxWidth: '70%',
                    padding: '1rem',
                    borderRadius: '12px',
                    background: msg.role === 'user' ? 'var(--primary)' : 'var(--dark-tertiary)',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {msg.content}
                  </div>
                  {msg.role === 'user' && (
                    <div style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: 'var(--secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <User size={18} color="white" />
                    </div>
                  )}
                </div>
              ))}
              
              {loading && (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Bot size={18} color="white" />
                  </div>
                  <div style={{
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'var(--dark-tertiary)'
                  }}>
                    <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ 
              padding: '1rem 1.5rem', 
              borderTop: '1px solid var(--border)',
              display: 'flex',
              gap: '0.75rem'
            }}>
              <input
                type="text"
                className="form-input"
                placeholder="Ask me anything about your career..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                className="btn btn-primary"
                onClick={handleSend}
                disabled={loading || !input.trim()}
              >
                <Send size={18} />
              </button>
            </div>
          </div>

          {/* Quick Questions Sidebar */}
          <div className="card animate-fadeIn" style={{ padding: '1rem' }}>
            <h4 style={{ marginBottom: '1rem' }}>Quick Questions</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {quickQuestions.map((q, i) => (
                <button
                  key={i}
                  className="btn btn-secondary"
                  style={{ 
                    justifyContent: 'flex-start',
                    fontSize: '0.875rem',
                    padding: '0.75rem'
                  }}
                  onClick={() => handleQuickQuestion(q.text)}
                >
                  {q.icon}
                  <span style={{ flex: 1, textAlign: 'left' }}>{q.text}</span>
                </button>
              ))}
            </div>

            <div style={{ 
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'rgba(99, 102, 241, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(99, 102, 241, 0.3)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Sparkles size={16} style={{ color: 'var(--secondary)' }} />
                <span style={{ fontWeight: 600 }}>Pro Tip</span>
              </div>
              <p className="text-secondary" style={{ fontSize: '0.8rem' }}>
                Be specific! The more details you provide about your background, the better advice I can give.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
