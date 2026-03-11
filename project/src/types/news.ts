export interface NewsItem {
  id: number;
  type: 'press-release' | 'report' | 'news' | 'for-owners';
  title: string;
  date: string;
  description: string;
  category: string;
  image: string;
}

export interface NewsFilter {
  label: string;
  value: string;
}