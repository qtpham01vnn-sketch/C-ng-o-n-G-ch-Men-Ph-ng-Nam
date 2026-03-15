
export interface NavLink {
  name: string;
  href: string;
  iconName: string;
}

export interface PolicyItem {
  title: string;
  desc: string;
  details?: string;
  documentUrl?: string;
  iconName: string;
  code: string;
  color: string;
  accent: string;
  badge?: string;
}

export interface StoryItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
}

export interface Employee {
  name: string;
  role: string;
  dept: string;
  img: string;
  quote: string;
  isFeatured?: boolean;
}

export interface FAQItem {
  category: 'salary' | 'insurance' | 'contract' | 'health' | 'benefits' | 'other';
  q: string;
  a: string;
}

export interface ActivityItem {
  url: string;
  title: string;
  type: 'img' | 'vid';
  category: 'social' | 'sports' | 'events' | 'daily';
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
}

export interface ShortVideo {
  id: string;
  title: string;
  author: string;
  avatar: string;
  thumbnail: string;
  duration: string;
}
