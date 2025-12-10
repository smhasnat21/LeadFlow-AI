import { Lead, LeadStatus, Platform } from './types';

// Color Palette from instructions
export const COLORS = {
  deepGreen: '#4A7C59',
  midGreen: '#6B906F',
  lightGreen: '#9CC599',
  paleGreen: '#C4D7B2',
  cream: '#E2E2B6',
  white: '#FFFFFF',
  textDark: '#1F2937',
  textLight: '#F3F4F6'
};

export const MOCK_LEADS: Lead[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    company: 'TechFlow Inc',
    email: 'sarah.j@techflow.com',
    phone: '+1 (555) 0123-4567',
    platform: Platform.WEBSITE,
    status: LeadStatus.NEW,
    score: 85,
    lastActive: new Date(),
    assignedTo: 'Unassigned',
    history: [
      { id: 'm1', sender: 'user', content: 'Hi, I saw your pricing page and have a question about the Enterprise tier.', timestamp: new Date(Date.now() - 1000 * 60 * 30) },
    ],
    behavioralData: {
      pageViews: 12,
      timeOnSite: '15m 20s',
      downloads: ['Enterprise_Feature_Sheet.pdf', 'Q3_Case_Study.pdf'],
      pagesVisited: ['/pricing', '/enterprise', '/contact'],
      lastVisit: new Date()
    }
  },
  {
    id: '2',
    name: 'Michael Chen',
    company: 'Innovate Corp',
    email: 'm.chen@innovate.co',
    phone: '+1 (555) 9876-5432',
    platform: Platform.LINKEDIN,
    status: LeadStatus.CONTACTED,
    score: 92,
    lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2),
    assignedTo: 'David Sales',
    history: [
      { id: 'm2', sender: 'user', content: 'We are looking for a CRM solution for 50 seats. Can we get a demo?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25) },
      { id: 'm3', sender: 'agent', content: 'Absolutely Michael, I can schedule that for you. How is Tuesday?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24) },
      { id: 'm4', sender: 'user', content: 'Tuesday works perfectly.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) },
    ],
    behavioralData: {
      pageViews: 24,
      timeOnSite: '45m 10s',
      downloads: ['Implementation_Guide.pdf'],
      pagesVisited: ['/demo-request', '/features', '/integrations/salesforce'],
      lastVisit: new Date(Date.now() - 1000 * 60 * 60 * 2)
    }
  },
  {
    id: '3',
    name: 'Emma Davis',
    company: 'Creative Studios',
    email: 'emma@creativestudios.net',
    phone: '+1 (555) 1111-2222',
    platform: Platform.INSTAGRAM,
    status: LeadStatus.NEW,
    score: 45,
    lastActive: new Date(Date.now() - 1000 * 60 * 5),
    assignedTo: 'Unassigned',
    history: [
      { id: 'm5', sender: 'user', content: 'Do you guys do influencer collabs?', timestamp: new Date(Date.now() - 1000 * 60 * 5) },
    ],
    behavioralData: {
      pageViews: 2,
      timeOnSite: '1m 30s',
      downloads: [],
      pagesVisited: ['/home', '/about'],
      lastVisit: new Date(Date.now() - 1000 * 60 * 5)
    }
  },
    {
    id: '4',
    name: 'James Wilson',
    company: 'Logistics Plus',
    email: 'j.wilson@logisticsplus.com',
    phone: '+1 (555) 4444-5555',
    platform: Platform.EMAIL,
    status: LeadStatus.QUALIFIED,
    score: 78,
    lastActive: new Date(Date.now() - 1000 * 60 * 60 * 48),
    assignedTo: 'Sarah Agent',
    history: [
      { id: 'm6', sender: 'user', content: 'Requesting quote for API integration.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48) },
    ],
    behavioralData: {
      pageViews: 8,
      timeOnSite: '12m 45s',
      downloads: ['API_Documentation_v2.pdf'],
      pagesVisited: ['/developers', '/api-docs', '/pricing'],
      lastVisit: new Date(Date.now() - 1000 * 60 * 60 * 48)
    }
  }
];

export const MOCK_ANALYTICS = [
  { name: 'Mon', leads: 40, responses: 35 },
  { name: 'Tue', leads: 30, responses: 28 },
  { name: 'Wed', leads: 55, responses: 50 },
  { name: 'Thu', leads: 80, responses: 75 },
  { name: 'Fri', leads: 65, responses: 60 },
  { name: 'Sat', leads: 20, responses: 18 },
  { name: 'Sun', leads: 15, responses: 15 },
];

export const LEAD_SOURCE_DATA = [
  { name: 'Website', value: 400 },
  { name: 'LinkedIn', value: 300 },
  { name: 'Email', value: 300 },
  { name: 'WhatsApp', value: 200 },
];