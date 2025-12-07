// Finance News API Service
// Using NewsAPI.org for real financial news
import { NEWS_API_KEY } from '@env';

const NEWS_API_BASE = 'https://newsapi.org/v2';

// Fallback to demo data if API key not set
const DEMO_ARTICLES = [
  {
    id: '1',
    title: 'Federal Reserve Signals Potential Rate Cuts in 2024',
    subtitle: 'Central bank officials hint at policy shift as inflation moderates',
    tag: 'Markets',
    readTime: '4 min read',
    publishedAt: Date.now() - 7200000,
    publishedAtLabel: '2 hours ago',
    content: 'Federal Reserve officials have begun signaling a potential shift in monetary policy, with several members suggesting that interest rate cuts could be on the table in 2024. This comes as inflation data shows continued moderation, with the Consumer Price Index falling to 3.2% year-over-year. Market participants are now pricing in a 70% probability of at least one rate cut by mid-2024.',
    source: 'FinNews',
    author: 'Financial Desk',
  },
  {
    id: '2',
    title: 'Tech Stocks Rally on AI Optimism',
    subtitle: 'Major technology companies post strong gains amid artificial intelligence boom',
    tag: 'Tech',
    readTime: '3 min read',
    publishedAt: Date.now() - 14400000,
    publishedAtLabel: '4 hours ago',
    content: 'Technology stocks surged in trading today, with the Nasdaq Composite climbing 2.3% as investors bet on the transformative potential of artificial intelligence. Leading the gains were semiconductor manufacturers and cloud computing providers, with several companies announcing new AI-focused initiatives. Analysts suggest the AI boom could add trillions to market valuations over the next decade.',
    source: 'FinNews',
    author: 'Tech Desk',
  },
  {
    id: '3',
    title: 'FinTech Unicorn Raises $500M in Series D Funding',
    subtitle: 'Digital payments platform reaches $10B valuation amid expansion plans',
    tag: 'Startups',
    readTime: '5 min read',
    publishedAt: Date.now() - 28800000,
    publishedAtLabel: '8 hours ago',
    content: 'A leading fintech startup has successfully closed a $500 million Series D funding round, valuing the company at $10 billion. The digital payments platform, which serves over 50 million users across 30 countries, plans to use the funds for international expansion and product development. The round was led by prominent venture capital firms, with participation from strategic investors in the financial services sector.',
    source: 'FinNews',
    author: 'Startup Desk',
  },
  {
    id: '4',
    title: 'New Crypto Regulations Take Effect',
    subtitle: 'SEC implements comprehensive framework for digital asset markets',
    tag: 'Policy',
    readTime: '6 min read',
    publishedAt: Date.now() - 43200000,
    publishedAtLabel: 'Yesterday',
    content: 'The Securities and Exchange Commission has officially implemented its new regulatory framework for cryptocurrencies and digital assets. The rules require most crypto exchanges to register as securities exchanges and mandate stricter disclosure requirements for token issuers. Industry experts are divided on the impact, with some praising the regulatory clarity while others express concerns about compliance costs and innovation constraints.',
    source: 'FinNews',
    author: 'Policy Desk',
  },
  {
    id: '5',
    title: 'Asian Markets Surge on China Economic Data',
    subtitle: 'Positive manufacturing numbers fuel optimism about regional growth',
    tag: 'Global',
    readTime: '4 min read',
    publishedAt: Date.now() - 86400000,
    publishedAtLabel: 'Yesterday',
    content: 'Asian stock markets posted strong gains following the release of better-than-expected manufacturing data from China. The country\'s Purchasing Managers\' Index rose to 51.2, indicating expansion in factory activity. Regional markets responded positively, with Hong Kong\'s Hang Seng Index gaining 3.1% and Japan\'s Nikkei 225 climbing 2.4%. Economists suggest this could signal a broader recovery in the region.',
    source: 'FinNews',
    author: 'Global Desk',
  },
  {
    id: '6',
    title: 'Oil Prices Climb on Supply Concerns',
    subtitle: 'OPEC production cuts drive energy markets higher',
    tag: 'Markets',
    readTime: '3 min read',
    publishedAt: Date.now() - 129600000,
    publishedAtLabel: '2 days ago',
    content: 'Crude oil prices rose sharply today, with Brent crude reaching $85 per barrel as OPEC members announced extended production cuts. The cartel\'s decision to maintain supply restrictions through the first quarter comes as global demand remains robust. Energy analysts predict prices could continue climbing if geopolitical tensions persist in key producing regions.',
    source: 'FinNews',
    author: 'Commodities Desk',
  },
];

// Format timestamp to relative time
const getRelativeTime = (timestamp) => {
  const now = Date.now();
  const diff = now - timestamp;
  
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return new Date(timestamp).toLocaleDateString();
};

// Transform NewsAPI article to our format
const transformNewsArticle = (article, index) => {
  const categories = ['Markets', 'Tech', 'Global', 'Policy', 'Startups'];
  const randomTag = categories[Math.floor(Math.random() * categories.length)];
  
  // Remove the "[+xxxx chars]" text from content
  let cleanContent = article.content || article.description || 'Full article content not available.';
  cleanContent = cleanContent.replace(/\[\+\d+\s+chars\]/g, '');
  
  // If content is too short, add the description
  if (cleanContent.length < 200 && article.description) {
    cleanContent = article.description + '\n\n' + cleanContent;
  }
  
  return {
    id: article.url || `article-${index}`,
    title: article.title || 'Untitled Article',
    subtitle: article.description || article.content?.substring(0, 150) || '',
    tag: randomTag,
    readTime: '4 min read',
    publishedAt: new Date(article.publishedAt).getTime(),
    publishedAtLabel: getRelativeTime(new Date(article.publishedAt).getTime()),
    content: cleanContent,
    source: article.source?.name || 'News Source',
    author: article.author || 'Staff Writer',
    imageUrl: article.urlToImage,
  };
};

// Fetch articles from NewsAPI
export const fetchFinanceNews = async () => {
  try {
    // If no API key, return demo data
    if (!NEWS_API_KEY || NEWS_API_KEY === 'your_newsapi_key_here' || NEWS_API_KEY === 'YOUR_NEWSAPI_KEY') {
      console.log('Using demo articles. Add your API key to .env file. Get a free key from https://newsapi.org');
      return DEMO_ARTICLES;
    }

    // Fetch from NewsAPI - business/finance category
    const response = await fetch(
      `${NEWS_API_BASE}/top-headlines?category=business&language=en&pageSize=20&apiKey=${NEWS_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch news');
    }

    const data = await response.json();
    
    if (data.status === 'ok' && data.articles) {
      return data.articles.map(transformNewsArticle);
    }
    
    // Fallback to demo data
    return DEMO_ARTICLES;
    
  } catch (error) {
    console.error('Error fetching news:', error);
    // Return demo data on error
    return DEMO_ARTICLES;
  }
};

// Fetch articles by category
export const fetchNewsByCategory = async (category) => {
  const allArticles = await fetchFinanceNews();
  
  if (category === 'All') {
    return allArticles;
  }
  
  return allArticles.filter(article => article.tag === category);
};

// Search articles
export const searchArticles = async (query) => {
  try {
    if (!NEWS_API_KEY || NEWS_API_KEY === 'your_newsapi_key_here' || NEWS_API_KEY === 'YOUR_NEWSAPI_KEY') {
      const articles = DEMO_ARTICLES;
      return articles.filter(article => 
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.subtitle.toLowerCase().includes(query.toLowerCase())
      );
    }

    const response = await fetch(
      `${NEWS_API_BASE}/everything?q=${query} AND (finance OR business OR markets)&language=en&sortBy=publishedAt&pageSize=20&apiKey=${NEWS_API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Search failed');
    }

    const data = await response.json();
    
    if (data.status === 'ok' && data.articles) {
      return data.articles.map(transformNewsArticle);
    }
    
    return [];
    
  } catch (error) {
    console.error('Error searching articles:', error);
    return [];
  }
};

