export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  points: string[];
  iconName: 'Zap' | 'TrendingUp' | 'Camera';
}

export interface CaseStudy {
  id: string;
  brand: string;
  problem: string;
  solution: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  brand: string;
  videoThumbnail?: string;
}