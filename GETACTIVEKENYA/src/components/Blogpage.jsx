import React, { useState, useEffect } from 'react';
import '../SingleBlogPage.css';


// Extended blog data with full content
const blogData = {
  "articles": [
    {
      "id": 1,
      "title": "5 Simple Daily Practices for Better Mental Health",
      "excerpt": "Discover easy-to-implement daily habits that can significantly improve your mental wellbeing and reduce stress in your everyday life.",
      "content": `
        <p>Mental health is just as important as physical health, yet it's often overlooked in our busy lives. Here are five simple practices you can incorporate into your daily routine to significantly boost your mental wellbeing.</p>
        
        <h2>1. Start Your Day with Mindful Breathing</h2>
        <p>Before checking your phone or jumping into your daily tasks, spend 5-10 minutes focusing on your breath. This simple practice can help reduce anxiety, improve focus, and set a positive tone for your entire day.</p>
        
        <h2>2. Practice Gratitude</h2>
        <p>Keep a gratitude journal and write down three things you're grateful for each day. Research shows that regular gratitude practice can improve mood, reduce stress, and enhance overall life satisfaction.</p>
        
        <h2>3. Move Your Body Daily</h2>
        <p>Physical activity doesn't have to mean intense workouts. A simple 15-minute walk, gentle stretching, or dancing to your favorite music can boost endorphins and improve your mental state.</p>
        
        <h2>4. Connect with Others</h2>
        <p>Human connection is vital for mental health. Make time to have meaningful conversations with friends, family, or colleagues. Even a brief check-in can make a significant difference.</p>
        
        <h2>5. Establish Boundaries with Technology</h2>
        <p>Create tech-free zones or times in your day. Constant connectivity can increase stress and anxiety. Allow yourself moments of digital silence to recharge mentally.</p>
        
        <p>Remember, implementing these practices doesn't require perfection. Start small and be consistent. Your mental health journey is unique, and every small step counts toward building a healthier, more balanced life.</p>
      `,
      "author": "Dr. Sarah Johnson",
      "category": "Mental Health",
      "date": "2024-05-28",
      "readTime": "5 min read",
      "image": "/blog9.png",
      "tags": ["mental health", "wellness", "daily habits", "stress management"]
    },
    {
      "id": 2,
      "title": "Natural Ingredients for Radiant Skin: A Holistic Approach",
      "excerpt": "Learn about powerful natural ingredients that can transform your skin and how to incorporate them into your daily skincare routine.",
      "content": `
        <p>Your skin is a reflection of your overall health. Taking a holistic approach to skincare means considering both external treatments and internal wellness to achieve truly radiant skin.</p>
        
        <h2>The Power of Natural Ingredients</h2>
        <p>Natural skincare ingredients have been used for centuries, and modern science continues to validate their effectiveness. Unlike harsh chemicals, natural ingredients work in harmony with your skin's natural processes.</p>
        
        <h2>Key Natural Ingredients for Glowing Skin</h2>
        
        <h3>Aloe Vera</h3>
        <p>Known for its soothing and healing properties, aloe vera is perfect for sensitive or irritated skin. It provides deep hydration while reducing inflammation.</p>
        
        <h3>Honey</h3>
        <p>Raw honey is a natural humectant and antimicrobial agent. It helps retain moisture while fighting bacteria that can cause breakouts.</p>
        
        <h3>Green Tea</h3>
        <p>Rich in antioxidants, green tea helps protect the skin from environmental damage and can reduce signs of aging when applied topically.</p>
        
        <h2>Creating Your Natural Skincare Routine</h2>
        <p>Start slowly when introducing natural ingredients. Patch test new ingredients and give your skin time to adjust. Consistency is key to seeing results.</p>
        
        <p>Remember, true skin health comes from within. A balanced diet, adequate hydration, and stress management are just as important as your external skincare routine.</p>
      `,
      "author": "Dr. James Mwangi",
      "category": "Skin Care",
      "date": "2024-05-20",
      "readTime": "7 min read",
      "image": "/blog2.png",
      "tags": ["skincare", "natural ingredients", "holistic health", "beauty"]
    },
    {
      "id": 3,
      "title": "The Mind-Body Connection: How Exercise Impacts Mental Health",
      "excerpt": "Explore the powerful connection between regular physical activity and improved mental wellbeing, backed by scientific research.",
      "content": `
        <p>The relationship between physical exercise and mental health is profound and well-documented. Regular physical activity can be as effective as medication for treating mild to moderate depression and anxiety.</p>
        
        <h2>The Science Behind Exercise and Mental Health</h2>
        <p>When you exercise, your body releases endorphins, often called "feel-good" hormones. These natural chemicals help reduce pain perception and create feelings of euphoria and well-being.</p>
        
        <h2>Benefits of Regular Exercise for Mental Health</h2>
        
        <h3>Reduced Anxiety and Depression</h3>
        <p>Exercise has been shown to be as effective as antidepressant medication for some people with mild to moderate depression. It helps regulate neurotransmitters like serotonin and dopamine.</p>
        
        <h3>Improved Sleep Quality</h3>
        <p>Regular physical activity helps regulate your circadian rhythm, leading to better sleep quality and duration, which is crucial for mental health.</p>
        
        <h3>Enhanced Self-Esteem</h3>
        <p>Achieving fitness goals, no matter how small, builds confidence and self-efficacy. The sense of accomplishment from regular exercise translates to other areas of life.</p>
        
        <h2>Getting Started: Exercise for Mental Health</h2>
        <p>You don't need to become a marathon runner to experience mental health benefits. Start with activities you enjoy – dancing, walking, swimming, or gardening all count as beneficial exercise.</p>
        
        <p>The key is consistency rather than intensity. Even 15-20 minutes of moderate activity most days of the week can make a significant difference in your mental wellbeing.</p>
      `,
      "author": "Dr. Amina Wanjiku",
      "category": "Physical Wellness",
      "date": "2024-05-15",
      "readTime": "6 min read",
      "image": "/blog4.png",
      "tags": ["exercise", "mental health", "mind-body connection", "fitness"]
    },
    {
      "id": 4,
      "title": "Managing Anxiety in the Digital Age",
      "excerpt": "Practical strategies for dealing with anxiety in our hyper-connected world, including digital detox techniques and mindfulness practices.",
      "content": `
        <p>In today's digital age, anxiety has become increasingly common. The constant connectivity and information overload can overwhelm our mental resources, leading to heightened stress and anxiety levels.</p>
        
        <h2>Understanding Digital Anxiety</h2>
        <p>Digital anxiety manifests in various ways: FOMO (fear of missing out), social media comparison, information overwhelm, and the pressure to be constantly available and responsive.</p>
        
        <h2>Signs You May Be Experiencing Digital Anxiety</h2>
        <ul>
          <li>Feeling anxious when away from your phone or internet</li>
          <li>Compulsively checking social media or news</li>
          <li>Difficulty sleeping due to screen time</li>
          <li>Comparing yourself to others online</li>
          <li>Feeling overwhelmed by digital notifications</li>
        </ul>
        
        <h2>Strategies for Managing Digital Anxiety</h2>
        
        <h3>Implement Digital Boundaries</h3>
        <p>Create specific times for checking emails and social media. Turn off non-essential notifications and establish phone-free zones in your home.</p>
        
        <h3>Practice Mindful Technology Use</h3>
        <p>Before picking up your device, pause and ask yourself why you're reaching for it. Are you bored, anxious, or genuinely need information?</p>
        
        <h3>Regular Digital Detoxes</h3>
        <p>Schedule regular breaks from technology – start with an hour and gradually increase. Use this time for offline activities like reading, walking, or spending time in nature.</p>
        
        <h2>Building Resilience</h2>
        <p>Developing coping strategies and building emotional resilience can help you navigate the digital world more mindfully and reduce anxiety levels.</p>
        
        <p>Remember, technology should serve you, not control you. Taking charge of your digital habits is an important step in managing modern anxiety.</p>
      `,
      "author": "Dr. Michael Omondi",
      "category": "Mental Health",
      "date": "2024-05-10",
      "readTime": "8 min read",
      "image": "/blog1.png",
      "tags": ["anxiety", "digital wellness", "mindfulness", "stress management"]
    },
    {
      "id": 5,
      "title": "Building Healthy Relationships: Communication is Key",
      "excerpt": "Learn essential communication skills that can strengthen your relationships and improve your overall emotional wellbeing.",
      "content": `
        <p>Healthy relationships are fundamental to our mental and emotional wellbeing. Whether it's with family, friends, or romantic partners, good communication forms the foundation of all meaningful connections.</p>
        
        <h2>The Importance of Healthy Relationships</h2>
        <p>Strong relationships provide emotional support, reduce stress, boost self-esteem, and can even improve physical health. People with strong social connections tend to live longer and have better mental health.</p>
        
        <h2>Key Elements of Healthy Communication</h2>
        
        <h3>Active Listening</h3>
        <p>True listening means giving your full attention, avoiding interruptions, and trying to understand the other person's perspective before formulating your response.</p>
        
        <h3>Expressing Emotions Clearly</h3>
        <p>Use "I" statements to express your feelings without blaming or criticizing. For example, "I feel hurt when..." rather than "You always..."</p>
        
        <h3>Setting Healthy Boundaries</h3>
        <p>Boundaries aren't walls; they're guidelines that help maintain respect and understanding in relationships. They protect your well-being while honoring others'.</p>
        
        <h2>Common Communication Pitfalls</h2>
        <ul>
          <li>Assuming you know what the other person is thinking</li>
          <li>Bringing up past issues during current discussions</li>
          <li>Using absolute terms like "always" or "never"</li>
          <li>Responding defensively instead of listening</li>
        </ul>
        
        <h2>Building Stronger Connections</h2>
        <p>Make time for meaningful conversations. Put away devices and give your full attention to the people you care about. Small gestures of appreciation and understanding can significantly strengthen relationships.</p>
        
        <p>Remember, healthy relationships require effort from all parties involved. Be patient with yourself and others as you develop better communication skills.</p>
      `,
      "author": "Dr. Michael Omondi",
      "category": "Relationships",
      "date": "2024-05-05",
      "readTime": "6 min read",
      "image": "/blog5.png",
      "tags": ["relationships", "communication", "emotional health", "therapy"]
    },
    {
      "id": 6,
      "title": "Nutrition for Mental Clarity and Emotional Balance",
      "excerpt": "Discover how the foods you eat directly impact your mood, energy levels, and cognitive function throughout the day.",
      "content": `
        <p>The connection between nutrition and mental health is increasingly recognized by healthcare professionals. What we eat directly affects our brain chemistry, influencing our mood, energy levels, and cognitive function.</p>
        
        <h2>The Gut-Brain Connection</h2>
        <p>Your gut produces about 90% of your body's serotonin, a neurotransmitter that affects mood. This is why gut health is so closely linked to mental health and emotional well-being.</p>
        
        <h2>Foods That Support Mental Clarity</h2>
        
        <h3>Omega-3 Rich Foods</h3>
        <p>Fatty fish, walnuts, and flaxseeds provide essential omega-3 fatty acids that support brain health and can help reduce symptoms of depression and anxiety.</p>
        
        <h3>Complex Carbohydrates</h3>
        <p>Whole grains, legumes, and vegetables provide steady energy and help maintain stable blood sugar levels, preventing mood swings and energy crashes.</p>
        
        <h3>Antioxidant-Rich Foods</h3>
        <p>Berries, dark leafy greens, and colorful vegetables protect the brain from oxidative stress and support cognitive function.</p>
        
        <h2>Foods to Limit for Better Mental Health</h2>
        <ul>
          <li>Processed foods high in sugar and unhealthy fats</li>
          <li>Excessive caffeine, which can increase anxiety</li>
          <li>Alcohol, which can disrupt sleep and mood regulation</li>
          <li>Foods with artificial additives and preservatives</li>
        </ul>
        
        <h2>Creating a Brain-Healthy Diet</h2>
        <p>Focus on whole, unprocessed foods. Include a variety of colors on your plate to ensure you're getting diverse nutrients. Stay hydrated and eat regular meals to maintain stable energy levels.</p>
        
        <p>Remember, small changes can make a big difference. Start by adding one brain-healthy food to your daily routine and gradually build from there.</p>
      `,
      "author": "Dr. Sarah Johnson",
      "category": "Nutrition",
      "date": "2024-04-28",
      "readTime": "9 min read",
      "image": "/blog7.png",
      "tags": ["nutrition", "mental health", "brain food", "emotional balance"]
    },
    {
      "id": 7,
      "title": "Sleep Hygiene: The Foundation of Mental Wellness",
      "excerpt": "Understanding the critical role of quality sleep in mental health and practical tips for improving your sleep habits.",
      "content": `
        <p>Sleep is not a luxury—it's a necessity for mental and physical health. Poor sleep quality is linked to numerous mental health issues including depression, anxiety, and cognitive impairment.</p>
        
        <h2>Why Sleep Matters for Mental Health</h2>
        <p>During sleep, your brain processes emotions, consolidates memories, and clears out toxins. Without adequate quality sleep, these essential processes are disrupted, affecting your mental well-being.</p>
        
        <h2>The Science of Sleep and Mental Health</h2>
        <p>Sleep deprivation affects the prefrontal cortex, the area responsible for decision-making and emotional regulation. It also increases activity in the amygdala, making you more reactive to stress and negative emotions.</p>
        
        <h2>Essential Sleep Hygiene Practices</h2>
        
        <h3>Maintain a Consistent Sleep Schedule</h3>
        <p>Go to bed and wake up at the same time every day, even on weekends. This helps regulate your body's internal clock.</p>
        
        <h3>Create a Sleep-Conducive Environment</h3>
        <p>Keep your bedroom cool, dark, and quiet. Consider blackout curtains, white noise machines, or earplugs if needed.</p>
        
        <h3>Develop a Relaxing Bedtime Routine</h3>
        <p>Start winding down 1-2 hours before bed. This might include reading, gentle stretching, meditation, or taking a warm bath.</p>
        
        <h2>Common Sleep Disruptors</h2>
        <ul>
          <li>Screen time before bed (blue light disrupts melatonin production)</li>
          <li>Caffeine consumption late in the day</li>
          <li>Large meals or alcohol close to bedtime</li>
          <li>Irregular sleep schedules</li>
          <li>Stress and racing thoughts</li>
        </ul>
        
        <h2>When to Seek Help</h2>
        <p>If you've tried improving your sleep hygiene but still struggle with sleep issues, consider consulting a healthcare provider. Sleep disorders like sleep apnea or chronic insomnia may require professional treatment.</p>
        
        <p>Remember, good sleep hygiene is a practice, not a perfection. Be patient with yourself as you develop better sleep habits.</p>
      `,
      "author": "Dr. Amina Wanjiku",
      "category": "Sleep Health",
      "date": "2024-04-20",
      "readTime": "7 min read",
      "image": "/blog8.png",
      "tags": ["sleep", "mental health", "wellness", "self-care"]
    },
    {
      "id": 8,
      "title": "Stress Management Techniques for Busy Professionals",
      "excerpt": "Effective stress management strategies specifically designed for people with demanding careers and busy lifestyles.",
      "content": `
        <p>Professional life can be incredibly demanding, often leading to chronic stress that affects both mental and physical health. Here are practical strategies specifically designed for busy professionals to manage stress effectively.</p>
        
        <h2>Understanding Professional Stress</h2>
        <p>Work-related stress can stem from heavy workloads, tight deadlines, difficult colleagues, job insecurity, or lack of work-life balance. Recognizing the sources of your stress is the first step in managing it.</p>
        
        <h2>Quick Stress-Relief Techniques</h2>
        
        <h3>The 4-7-8 Breathing Technique</h3>
        <p>Inhale for 4 counts, hold for 7, exhale for 8. This can be done anywhere and helps activate your body's relaxation response in just minutes.</p>
        
        <h3>Progressive Muscle Relaxation</h3>
        <p>Tense and release different muscle groups starting from your toes and working up to your head. This helps release physical tension and mental stress.</p>
        
        <h3>Mindful Moments</h3>
        <p>Take 2-3 minutes throughout your day to practice mindfulness. Focus on your breath, observe your surroundings, or do a brief body scan.</p>
        
        <h2>Long-term Stress Management Strategies</h2>
        
        <h3>Time Management and Prioritization</h3>
        <p>Use techniques like the Eisenhower Matrix to prioritize tasks. Focus on important tasks first and learn to delegate or eliminate non-essential activities.</p>
        
        <h3>Setting Boundaries</h3>
        <p>Learn to say no to additional commitments when you're already stretched thin. Set clear boundaries between work and personal time.</p>
        
        <h3>Regular Exercise</h3>
        <p>Even 15-20 minutes of physical activity can significantly reduce stress levels. Find activities you can easily incorporate into your schedule.</p>
        
        <h2>Building Resilience</h2>
        <p>Develop a growth mindset, practice self-compassion, and build a strong support network. These factors help you bounce back from stressful situations more quickly.</p>
        
        <p>Remember, managing stress is an ongoing process, not a one-time fix. Experiment with different techniques to find what works best for your lifestyle and stress patterns.</p>
      `,
      "author": "Dr. Sarah Johnson",
      "category": "Stress Management",
      "date": "2024-04-15",
      "readTime": "10 min read",
      "image": "/blog6.png",
      "tags": ["stress management", "professional life", "work-life balance", "productivity"]
    }
  ]
};

// Header Component (reused from blog list page)
const Header = ({ onBackToBlog }) => {
  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">
          GetActive<span>Kenya</span>
        </div>


          {/* Navigation links */}
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#therapists">Therapists</a></li>
          <li><a href="/">Book Session</a></li>
          <li><button className="nav-link-btn" onClick={onBackToBlog}>Blog</button></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

// Article Navigation Component
const ArticleNavigation = ({ currentIndex, totalArticles, onNavigate, prevArticle, nextArticle }) => {
  return (
    <div className="article-navigation">
      <div className="nav-info">
        <span className="article-counter">
          Article {currentIndex + 1} of {totalArticles}
        </span>
      </div>
      
      <div className="nav-buttons">
        <button 
          className="nav-btn prev-btn" 
          onClick={() => onNavigate('prev')}
          disabled={currentIndex === 0}
        >
          <span className="nav-arrow">←</span>
          <div className="nav-content">
            <span className="nav-label">Previous</span>
            {prevArticle && (
              <span className="nav-title">{prevArticle.title}</span>
            )}
          </div>
        </button>
        
        <button 
          className="nav-btn next-btn" 
          onClick={() => onNavigate('next')}
          disabled={currentIndex === totalArticles - 1}
        >
          <div className="nav-content">
            <span className="nav-label">Next</span>
            {nextArticle && (
              <span className="nav-title">{nextArticle.title}</span>
            )}
          </div>
          <span className="nav-arrow">→</span>
        </button>
      </div>
    </div>
  );
};

// Related Articles Component
const RelatedArticles = ({ currentArticle, allArticles, onArticleSelect }) => {
  const relatedArticles = allArticles
    .filter(article => 
      article.id !== currentArticle.id && 
      (article.category === currentArticle.category || 
       article.tags.some(tag => currentArticle.tags.includes(tag)))
    )
    .slice(0, 3);

  if (relatedArticles.length === 0) return null;

  return (
    <div className="related-articles">
      <h3>Related Articles</h3>
      <div className="related-grid">
        {relatedArticles.map(article => (
          <div 
            key={article.id} 
            className="related-card"
            onClick={() => onArticleSelect(article.id)}
          >
            <img src={article.image} alt={article.title} />
            <div className="related-info">
              <span className="related-category">{article.category}</span>
              <h4>{article.title}</h4>
              <p>{article.readTime}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Social Share Component
const SocialShare = ({ article }) => {
  const shareUrl = window.location.href;
  const shareText = `Check out this article: ${article.title}`;

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`
  };

  const handleShare = (platform) => {
    window.open(shareLinks[platform], '_blank', 'width=600,height=400');
  };

  return (
    <div className="social-share">
      <h4>Share this article</h4>
      <div className="share-buttons">
        <button onClick={() => handleShare('twitter')} className="share-btn twitter">
          Twitter
        </button>
        <button onClick={() => handleShare('facebook')} className="share-btn facebook">
          Facebook
        </button>
        <button onClick={() => handleShare('linkedin')} className="share-btn linkedin">
          LinkedIn
        </button>
        <button onClick={() => handleShare('whatsapp')} className="share-btn whatsapp">
          WhatsApp
        </button>
      </div>
    </div>
  );
};

// Main Single Blog Page Component
const SingleBlogPage = ({ articleId: initialArticleId, onBackToBlog }) => {
  const [currentArticleId, setCurrentArticleId] = useState(initialArticleId || 1);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Sort articles by date (newest first) and create indexed array
  useEffect(() => {
    try {
      const sortedArticles = [...blogData.articles].sort((a, b) => 
        new Date(b.date) - new Date(a.date)
      );
      setArticles(sortedArticles);
      setLoading(false);
    } catch (err) {
      setError(true);
      setLoading(false);
    }
  }, []);

  // Find current article and its index
  const currentArticle = articles.find(article => article.id === currentArticleId);
  const currentIndex = articles.findIndex(article => article.id === currentArticleId);
  
  // Get previous and next articles
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  // Handle navigation between articles
  const handleNavigation = (direction) => {
    if (direction === 'prev' && prevArticle) {
      setCurrentArticleId(prevArticle.id);
    } else if (direction === 'next' && nextArticle) {
      setCurrentArticleId(nextArticle.id);
    }
    
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle article selection from related articles
  const handleArticleSelect = (articleId) => {
    setCurrentArticleId(articleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Get author initials
  const getAuthorInitials = (authorName) => {
    return authorName.split(' ').map(name => name[0]).join('').substring(0, 2);
  };

  if (loading) {
    return (
      <div className="single-blog-page">
        <Header onBackToBlog={onBackToBlog} />
        <div className="loading">Loading article...</div>
      </div>
    );
  }

  if (error || !currentArticle) {
    return (
      <div className="single-blog-page">
        <Header onBackToBlog={onBackToBlog} />
        <div className="error">
          <h2>Article not found</h2>
          <p>The article you're looking for doesn't exist.</p>
          <button onClick={onBackToBlog} className="back-btn">
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="single-blog-page">
      <Header onBackToBlog={onBackToBlog} />
      
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <button onClick={onBackToBlog} className="breadcrumb-link">Blog</button>
          <span className="breadcrumb-separator">→</span>
          <span className="breadcrumb-current">{currentArticle.category}</span>
        </div>
      </div>

      {/* Article Header */}
      <header className="article-header">
        <div className="container">
          <div className="article-meta">
            <span className="category-tag">{currentArticle.category}</span>
            <span className="read-time">{currentArticle.readTime}</span>
          </div>
          <h1 className="article-title">{currentArticle.title}</h1>
          <p className="article-excerpt">{currentArticle.excerpt}</p>
          
          <div className="article-info">
            <div className="author-info">
              <div className="author-avatar">
                {getAuthorInitials(currentArticle.author)}
              </div>
              <div className="author-details">
                <span className="author-name">{currentArticle.author}</span>
                <span className="article-date">Published on {formatDate(currentArticle.date)}</span>
              </div>
            </div>
            <div className="article-tags">
              {currentArticle.tags.map(tag => (
                <span key={tag} className="tag">#{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Article Image */}
      <div className="article-image-container">
        <div className="container">
          <img 
            src={currentArticle.image} 
            alt={currentArticle.title}
            className="article-image"
          />
        </div>
      </div>

      {/* Article Content */}
      <main className="article-content">
        <div className="container">
          <div className="content-wrapper">
            <article 
              className="article-body"
              dangerouslySetInnerHTML={{ __html: currentArticle.content }}
            />
            
            <aside className="article-sidebar">
              <SocialShare article={currentArticle} />
            </aside>
          </div>
        </div>
      </main>

      {/* Article Navigation */}
      <section className="navigation-section">
        <div className="container">
          <ArticleNavigation
            currentIndex={currentIndex}
            totalArticles={articles.length}
            onNavigate={handleNavigation}
            prevArticle={prevArticle}
            nextArticle={nextArticle}
          />
        </div>
      </section>

      {/* Related Articles */}
      <section className="related-section">
        <div className="container">
          <RelatedArticles
            currentArticle={currentArticle}
            allArticles={articles}
            onArticleSelect={handleArticleSelect}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 GetActiveKenya. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default SingleBlogPage;