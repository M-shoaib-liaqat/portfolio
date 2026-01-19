
export interface Project {
  id: string;
  title: string;
  category: 'Web' | 'Mobile' | 'Desktop' | 'AI';
  description: string;
  tech: string[];
  image: string;
  link?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; icon: string }[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
