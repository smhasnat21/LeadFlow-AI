export enum LeadStatus {
  NEW = 'NEW',
  CONTACTED = 'CONTACTED',
  QUALIFIED = 'QUALIFIED',
  CLOSED = 'CLOSED',
  LOST = 'LOST'
}

export enum Platform {
  EMAIL = 'Email',
  LINKEDIN = 'LinkedIn',
  WHATSAPP = 'WhatsApp',
  WEBSITE = 'Website',
  INSTAGRAM = 'Instagram'
}

export interface Message {
  id: string;
  sender: 'user' | 'agent' | 'ai';
  content: string;
  timestamp: Date;
}

export interface BehavioralData {
  pageViews: number;
  timeOnSite: string; // e.g., "5m 30s"
  downloads: string[]; // List of downloaded files
  pagesVisited: string[]; // Key pages visited
  lastVisit: Date;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  platform: Platform;
  status: LeadStatus;
  score: number; // 0-100
  lastActive: Date;
  history: Message[];
  notes?: string;
  assignedTo?: string;
  behavioralData?: BehavioralData;
}

export interface AnalyticsData {
  name: string;
  value: number;
}