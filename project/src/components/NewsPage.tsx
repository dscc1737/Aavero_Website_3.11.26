import React, { useState } from 'react';
import { ArrowUpRight, FileText, Newspaper, Download, ChevronRight } from 'lucide-react';
import { NewsItem, NewsFilter } from '../types/news';

const newsItems: NewsItem[] = [
  {
    id: 4,
    type: 'for-owners',
    title: 'Guide: Preparing Your Business for a Sale to an Investment Firm',
    date: '2024-03-01',
    description: 'A comprehensive guide for business owners on how to prepare their company for a sale to an investment firm.',
    category: 'For Owners',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80'
  },
  {
    id: 5,
    type: 'for-owners',
    title: 'Understanding Dilutive Equity Instruments',
    date: '2024-02-29',
    description: 'An in-depth exploration of dilutive equity instruments and their impact on business ownership structure.',
    category: 'For Owners',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80'
  }
];

const filters: NewsFilter[] = [
  { label: 'All', value: 'all' },
  { label: 'Press Releases', value: 'press-release' },
  { label: 'Reports', value: 'report' },
  { label: 'News', value: 'news' },
  { label: 'For Owners', value: 'for-owners' }
];

interface NewsPageProps {
  onArticleClick: (page: 'dilutive-equity' | 'article' | 'pe-guide') => void;
}

const NewsPage: React.FC<NewsPageProps> = ({ onArticleClick }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredNews = newsItems.filter(
    item => activeFilter === 'all' || item.type === activeFilter
  );

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Reports & News</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with our latest press releases, market reports, and portfolio company news.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 flex justify-center space-x-4">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter.value
                  ? 'bg-[#142240] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredNews.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-lg bg-white shadow-md transition-shadow hover:shadow-xl"
            >
              <div className="aspect-w-16 aspect-h-9 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142240]/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-[#142240]">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  {item.type === 'report' && <FileText className="h-4 w-4" />}
                  {item.type === 'press-release' && <Newspaper className="h-4 w-4" />}
                  {item.type === 'news' && <ArrowUpRight className="h-4 w-4" />}
                  <span>{new Date(item.date).toLocaleDateString('en-US', { 
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}</span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center space-x-4">
                  {item.type === 'report' ? (
                    <button className="inline-flex items-center text-[#142240] font-medium">
                      Download Report
                      <Download className="ml-2 h-4 w-4" />
                    </button>
                  ) : item.title === 'Understanding Dilutive Equity Instruments' ? (
                    <button 
                      onClick={() => onArticleClick('article')}
                      className="inline-flex items-center text-[#142240] font-medium"
                    >
                      Read More
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </button>
                  ) : item.title === 'Guide: Preparing Your Business for a Sale to an Investment Firm' ? (
                    <button 
                      onClick={() => onArticleClick('pe-guide')}
                      className="inline-flex items-center text-[#142240] font-medium"
                    >
                      Read More
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </button>
                  ) : (
                    <button className="inline-flex items-center text-[#142240] font-medium">
                      Read More
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;