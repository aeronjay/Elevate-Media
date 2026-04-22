export type ClientStatus = 'Healthy' | 'At Risk' | 'Onboarding' | 'Critical';
export type ClientTier = 'Enterprise' | 'Growth' | 'Starter';

export interface Client {
  id: string;
  name: string;
  industry: string;
  tier: ClientTier;
  retainer: number;
  status: ClientStatus;
  lastUpdate: string;
  accountManager: string;
  startDate: string;
  contractValue: number;
  health: number;
  description: string;
  invoices: {
    id: string;
    date: string;
    amount: number;
    status: 'Paid' | 'Pending' | 'Overdue';
  }[];
  performance: {week: string;engagement: number;reach: number;}[];
  comms: {id: string;author: string;time: string;message: string;}[];
}

export const clients: Client[] = [
{
  id: 'c1',
  name: 'Nova Athletics',
  industry: 'Fitness Apparel',
  tier: 'Enterprise',
  retainer: 18500,
  status: 'Healthy',
  lastUpdate: '2h ago',
  accountManager: 'Priya Shah',
  startDate: 'Jan 12, 2024',
  contractValue: 222000,
  health: 92,
  description:
  'Performance apparel brand scaling DTC through paid social and creator partnerships.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 18500, status: 'Paid' },
  { id: 'i2', date: 'Mar 01, 2026', amount: 18500, status: 'Paid' },
  { id: 'i3', date: 'Feb 01, 2026', amount: 18500, status: 'Paid' },
  { id: 'i4', date: 'Jan 01, 2026', amount: 17000, status: 'Paid' },
  { id: 'i5', date: 'Dec 01, 2025', amount: 17000, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 4.2, reach: 120 },
  { week: 'W2', engagement: 4.8, reach: 135 },
  { week: 'W3', engagement: 5.1, reach: 148 },
  { week: 'W4', engagement: 5.6, reach: 162 },
  { week: 'W5', engagement: 6.0, reach: 175 },
  { week: 'W6', engagement: 6.4, reach: 188 }],

  comms: [
  {
    id: 'm1',
    author: 'Priya Shah',
    time: '2h ago',
    message: 'Shared April creative brief — client approved round 1.'
  },
  {
    id: 'm2',
    author: 'Client',
    time: '1d ago',
    message: "Loving the new UGC direction. Let's lean in."
  },
  {
    id: 'm3',
    author: 'Marco Liu',
    time: '3d ago',
    message: 'CPA down 18% week-over-week on Meta.'
  }]

},
{
  id: 'c2',
  name: 'Bloom Skincare',
  industry: 'Beauty & Personal Care',
  tier: 'Growth',
  retainer: 9500,
  status: 'Critical',
  lastUpdate: '6d ago',
  accountManager: 'Jordan Reyes',
  startDate: 'Jun 03, 2024',
  contractValue: 114000,
  health: 38,
  description:
  'Clean skincare brand. Invoice overdue 14 days; escalated to finance.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 9500, status: 'Overdue' },
  { id: 'i2', date: 'Mar 01, 2026', amount: 9500, status: 'Paid' },
  { id: 'i3', date: 'Feb 01, 2026', amount: 9500, status: 'Paid' },
  { id: 'i4', date: 'Jan 01, 2026', amount: 9500, status: 'Paid' },
  { id: 'i5', date: 'Dec 01, 2025', amount: 9500, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 3.1, reach: 88 },
  { week: 'W2', engagement: 2.9, reach: 82 },
  { week: 'W3', engagement: 2.6, reach: 76 },
  { week: 'W4', engagement: 2.4, reach: 71 },
  { week: 'W5', engagement: 2.2, reach: 68 },
  { week: 'W6', engagement: 2.0, reach: 64 }],

  comms: [
  {
    id: 'm1',
    author: 'Finance Bot',
    time: '1h ago',
    message: 'Automated reminder sent for invoice #4821.'
  },
  {
    id: 'm2',
    author: 'Jordan Reyes',
    time: '2d ago',
    message: 'Left voicemail for Sarah (Bloom). Following up tomorrow.'
  }]

},
{
  id: 'c3',
  name: 'Ember Coffee Co.',
  industry: 'Food & Beverage',
  tier: 'Growth',
  retainer: 7200,
  status: 'Healthy',
  lastUpdate: '1d ago',
  accountManager: 'Priya Shah',
  startDate: 'Sep 18, 2024',
  contractValue: 86400,
  health: 84,
  description:
  'Specialty coffee roaster expanding into subscription box model.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 7200, status: 'Paid' },
  { id: 'i2', date: 'Mar 01, 2026', amount: 7200, status: 'Paid' },
  { id: 'i3', date: 'Feb 01, 2026', amount: 7200, status: 'Paid' },
  { id: 'i4', date: 'Jan 01, 2026', amount: 7200, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 3.8, reach: 54 },
  { week: 'W2', engagement: 4.0, reach: 61 },
  { week: 'W3', engagement: 4.3, reach: 68 },
  { week: 'W4', engagement: 4.5, reach: 74 },
  { week: 'W5', engagement: 4.7, reach: 79 },
  { week: 'W6', engagement: 5.0, reach: 85 }],

  comms: [
  {
    id: 'm1',
    author: 'Priya Shah',
    time: '1d ago',
    message: 'Subscription landing page copy approved.'
  },
  {
    id: 'm2',
    author: 'Client',
    time: '4d ago',
    message: 'Sending over new product photography tomorrow.'
  }]

},
{
  id: 'c4',
  name: 'Northwind Realty',
  industry: 'Real Estate',
  tier: 'Enterprise',
  retainer: 22000,
  status: 'At Risk',
  lastUpdate: '3h ago',
  accountManager: 'Marco Liu',
  startDate: 'Feb 28, 2023',
  contractValue: 264000,
  health: 58,
  description:
  'Regional brokerage. Lead volume down QoQ — strategy review scheduled.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 22000, status: 'Pending' },
  { id: 'i2', date: 'Mar 01, 2026', amount: 22000, status: 'Paid' },
  { id: 'i3', date: 'Feb 01, 2026', amount: 22000, status: 'Paid' },
  { id: 'i4', date: 'Jan 01, 2026', amount: 22000, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 2.8, reach: 210 },
  { week: 'W2', engagement: 2.6, reach: 198 },
  { week: 'W3', engagement: 2.4, reach: 185 },
  { week: 'W4', engagement: 2.3, reach: 172 },
  { week: 'W5', engagement: 2.5, reach: 180 },
  { week: 'W6', engagement: 2.7, reach: 192 }],

  comms: [
  {
    id: 'm1',
    author: 'Marco Liu',
    time: '3h ago',
    message: 'QBR scheduled for Friday. Preparing retention deck.'
  }]

},
{
  id: 'c5',
  name: 'Pulse Fitness',
  industry: 'Health & Wellness',
  tier: 'Growth',
  retainer: 8400,
  status: 'Onboarding',
  lastUpdate: '5h ago',
  accountManager: 'Jordan Reyes',
  startDate: 'Apr 08, 2026',
  contractValue: 100800,
  health: 72,
  description:
  'New boutique fitness chain. Kickoff complete, launching first campaigns next week.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 8400, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 1.2, reach: 18 },
  { week: 'W2', engagement: 1.8, reach: 24 }],

  comms: [
  {
    id: 'm1',
    author: 'Jordan Reyes',
    time: '5h ago',
    message: 'Brand guidelines received. Creative kickoff booked.'
  }]

},
{
  id: 'c6',
  name: 'Halcyon Travel',
  industry: 'Travel & Hospitality',
  tier: 'Enterprise',
  retainer: 16000,
  status: 'Healthy',
  lastUpdate: '8h ago',
  accountManager: 'Priya Shah',
  startDate: 'Nov 14, 2023',
  contractValue: 192000,
  health: 88,
  description:
  'Luxury travel concierge. Peak season content engine firing on all cylinders.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 16000, status: 'Paid' },
  { id: 'i2', date: 'Mar 01, 2026', amount: 16000, status: 'Paid' },
  { id: 'i3', date: 'Feb 01, 2026', amount: 16000, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 5.8, reach: 240 },
  { week: 'W2', engagement: 6.1, reach: 255 },
  { week: 'W3', engagement: 6.4, reach: 268 },
  { week: 'W4', engagement: 6.8, reach: 282 }],

  comms: [
  {
    id: 'm1',
    author: 'Priya Shah',
    time: '8h ago',
    message: 'Summer campaign concepts approved.'
  }]

},
{
  id: 'c7',
  name: 'Vertex SaaS',
  industry: 'B2B Software',
  tier: 'Starter',
  retainer: 4200,
  status: 'At Risk',
  lastUpdate: '2d ago',
  accountManager: 'Marco Liu',
  startDate: 'Oct 02, 2025',
  contractValue: 50400,
  health: 54,
  description:
  'Early-stage SaaS. Considering pausing engagement due to runway.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 4200, status: 'Pending' },
  { id: 'i2', date: 'Mar 01, 2026', amount: 4200, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 1.8, reach: 32 },
  { week: 'W2', engagement: 1.6, reach: 29 },
  { week: 'W3', engagement: 1.5, reach: 27 }],

  comms: [
  {
    id: 'm1',
    author: 'Marco Liu',
    time: '2d ago',
    message: 'Discussed scope reduction option with founder.'
  }]

},
{
  id: 'c8',
  name: 'Lumen Home',
  industry: 'Home Goods',
  tier: 'Starter',
  retainer: 3800,
  status: 'Healthy',
  lastUpdate: '1d ago',
  accountManager: 'Jordan Reyes',
  startDate: 'Jul 21, 2025',
  contractValue: 45600,
  health: 80,
  description:
  'Minimalist home goods brand. Steady organic growth on Instagram and Pinterest.',
  invoices: [
  { id: 'i1', date: 'Apr 01, 2026', amount: 3800, status: 'Paid' },
  { id: 'i2', date: 'Mar 01, 2026', amount: 3800, status: 'Paid' },
  { id: 'i3', date: 'Feb 01, 2026', amount: 3800, status: 'Paid' }],

  performance: [
  { week: 'W1', engagement: 3.2, reach: 42 },
  { week: 'W2', engagement: 3.4, reach: 46 },
  { week: 'W3', engagement: 3.6, reach: 49 },
  { week: 'W4', engagement: 3.8, reach: 53 }],

  comms: [
  {
    id: 'm1',
    author: 'Jordan Reyes',
    time: '1d ago',
    message: 'Shared Q2 content calendar.'
  }]

}];


export const salesActivity = [
{ month: 'Sep', projected: 92000, actual: 88400 },
{ month: 'Oct', projected: 98000, actual: 101200 },
{ month: 'Nov', projected: 105000, actual: 108600 },
{ month: 'Dec', projected: 112000, actual: 115300 },
{ month: 'Jan', projected: 118000, actual: 121800 },
{ month: 'Feb', projected: 122000, actual: 124500 },
{ month: 'Mar', projected: 126000, actual: 127900 },
{ month: 'Apr', projected: 130000, actual: 128400 }];


export const alerts = [
{
  id: 'a1',
  type: 'critical' as const,
  title: 'Overdue Payment — Bloom Skincare',
  subtitle: 'Invoice #4821 · 14 days overdue'
},
{
  id: 'a2',
  type: 'warning' as const,
  title: 'Missed Standup — Dev Team',
  subtitle: 'Today · 9:00 AM'
},
{
  id: 'a3',
  type: 'info' as const,
  title: 'Daily Outreach Progress',
  subtitle: '15 of 20 completed'
},
{
  id: 'a4',
  type: 'success' as const,
  title: 'New lead assigned to Marco',
  subtitle: 'Crestline Ventures · 1h ago'
},
{
  id: 'a5',
  type: 'warning' as const,
  title: 'Contract renewal in 7 days',
  subtitle: 'Halcyon Travel · $16k MRR'
},
{
  id: 'a6',
  type: 'info' as const,
  title: 'QBR prep due Friday',
  subtitle: 'Northwind Realty'
}];


export const kpis = [
{ label: 'MRR', value: '$128,400', trend: 5.2, positive: true },
{ label: 'Active Clients', value: '24', trend: 2.1, positive: true },
{ label: 'Pending Revenue', value: '$42,150', trend: -3.4, positive: false },
{ label: 'New Leads', value: '37', trend: 12.8, positive: true }];