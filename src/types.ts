export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  githubUrl: string;
  demoUrl: string;
  createdAt: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  subservices: string[];
}

export interface Testimonial {
  id: number;
  clientName: string;
  company: string;
  rating: number;
  comment: string;
  image: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  image: string;
  category: string;
  createdAt: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface EmergencyAlert {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'danger';
  active: boolean;
  createdAt: string;
}

