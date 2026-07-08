// TODO: Replace mock data with API endpoint data

export interface PipelineStage {
  stage: string;
  count: number;
  value: number | null;
  color: string;
  conversionFromPrev: number;
}

export interface TopDeal {
  id: number;
  name: string;
  company: string;
  value: number;
  stage: string;
  score: number;
  source: string;
  closeDate: string;
  temperature: 'Hot' | 'Warm' | 'Cold';
}

export interface RevenueTarget {
  month: string;
  actual: number;
  target: number;
}

export interface KpiCardData {
  id: number;
  label: string;
  value: string;
  trend: string;
  trendPositive: boolean;
  icon: string;
  accent: 'blue' | 'emerald' | 'indigo' | 'slate';
}

export interface RevenuePipelinePoint {
  month: string;
  value: number;
}

export interface FunnelStage {
  label: string;
  value: number;
  color: string;
}

export interface LeadSource {
  label: string;
  value: number;
  color: string;
}

export interface WeeklyMeeting {
  week: string;
  booked: number;
}

export interface AutomationRun {
  day: string;
  runs: number;
}

export interface QualifiedLead {
  id: number;
  name: string;
  company: string;
  source: string;
  score: number;
  temperature: 'Hot' | 'Warm' | 'Cold';
  stage: string;
  budget: string;
  status: string;
}

export interface ActivityItem {
  id: number;
  action: string;
  lead: string;
  tool: string;
  status: string;
  time: string;
}

export interface LeadRecord {
  id: number;
  name: string;
  email: string;
  company: string;
  source: string;
  score: number;
  temperature: 'Hot' | 'Warm' | 'Cold';
  stage: string;
  budget: string;
  meetingStatus: string;
  crmStatus: string;
}

// TODO: Replace mock data with API endpoint data
export const kpiCards: KpiCardData[] = [
  { id: 1, label: 'Total Leads', value: '1,842', trend: '+18.4% this month', trendPositive: true, icon: 'users', accent: 'blue' },
  { id: 2, label: 'Qualified Leads', value: '642', trend: '+12.8% this month', trendPositive: true, icon: 'check', accent: 'emerald' },
  { id: 3, label: 'Meetings Requested', value: '214', trend: '+9.6% this month', trendPositive: true, icon: 'calendar', accent: 'indigo' },
  { id: 4, label: 'Meetings Booked', value: '98', trend: '+15.2% this month', trendPositive: true, icon: 'calendar-check', accent: 'emerald' },
  { id: 5, label: 'Pipeline Value', value: '$2.48M', trend: '+22.1% this month', trendPositive: true, icon: 'dollar', accent: 'blue' },
  { id: 6, label: 'Follow-ups Sent', value: '376', trend: 'automated', trendPositive: true, icon: 'mail', accent: 'indigo' },
  { id: 7, label: 'Duplicates Blocked', value: '214', trend: 'CRM protected', trendPositive: true, icon: 'shield', accent: 'slate' },
  { id: 8, label: 'Automation Success', value: '99.8%', trend: 'stable', trendPositive: true, icon: 'zap', accent: 'emerald' },
];

// TODO: Replace mock data with API endpoint data
export const revenuePipelineData: RevenuePipelinePoint[] = [
  { month: 'Jan', value: 250000 },
  { month: 'Feb', value: 520000 },
  { month: 'Mar', value: 860000 },
  { month: 'Apr', value: 1350000 },
  { month: 'May', value: 1920000 },
  { month: 'Jun', value: 2480000 },
];

// TODO: Replace mock data with API endpoint data
export const funnelData: FunnelStage[] = [
  { label: 'Captured Leads', value: 1842, color: '#3B82F6' },
  { label: 'Validated Leads', value: 1320, color: '#6366F1' },
  { label: 'Qualified Leads', value: 642, color: '#8B5CF6' },
  { label: 'Meeting Requested', value: 214, color: '#A855F7' },
  { label: 'Meetings Booked', value: 98, color: '#10B981' },
  { label: 'Opportunities Created', value: 72, color: '#059669' },
];

// TODO: Replace mock data with API endpoint data
export const leadSourcesData: LeadSource[] = [
  { label: 'LinkedIn', value: 42, color: '#0EA5E9' },
  { label: 'Website', value: 25, color: '#3B82F6' },
  { label: 'Outbound', value: 17, color: '#8B5CF6' },
  { label: 'Referral', value: 10, color: '#10B981' },
  { label: 'Other', value: 6, color: '#94A3B8' },
];

// TODO: Replace mock data with API endpoint data
export const meetingsWeeklyData: WeeklyMeeting[] = [
  { week: 'Week 1', booked: 14 },
  { week: 'Week 2', booked: 21 },
  { week: 'Week 3', booked: 26 },
  { week: 'Week 4', booked: 37 },
];

// TODO: Replace mock data with API endpoint data
export const automationRunsData: AutomationRun[] = [
  { day: 'Mon', runs: 1284 },
  { day: 'Tue', runs: 1640 },
  { day: 'Wed', runs: 1420 },
  { day: 'Thu', runs: 1890 },
  { day: 'Fri', runs: 2210 },
  { day: 'Sat', runs: 1160 },
  { day: 'Sun', runs: 980 },
];

// TODO: Replace mock data with API endpoint data
export const recentLeads: QualifiedLead[] = [
  { id: 1, name: 'Ammar Khan', company: 'Delta Prime AI Solutions', source: 'Website', score: 88, temperature: 'Hot', stage: 'Meeting Requested', budget: '$18,000', status: 'Salesforce Updated' },
  { id: 2, name: 'Sarah Mitchell', company: 'TechFlow Inc.', source: 'LinkedIn', score: 91, temperature: 'Hot', stage: 'Opportunity Created', budget: '$32,000', status: 'Meeting Link Sent' },
  { id: 3, name: 'James Carter', company: 'GrowthStack Agency', source: 'Outbound', score: 76, temperature: 'Warm', stage: 'Qualified', budget: '$12,500', status: 'Follow-up Needed' },
  { id: 4, name: 'Priya Sharma', company: 'Nexus Commerce', source: 'Referral', score: 84, temperature: 'Hot', stage: 'Meeting Booked', budget: '$24,000', status: 'Confirmed' },
  { id: 5, name: 'David Chen', company: 'Orbit SaaS', source: 'Website', score: 69, temperature: 'Warm', stage: 'Nurture', budget: '$9,000', status: 'CRM Updated' },
  { id: 6, name: 'Emma Wilson', company: 'ScaleOps Group', source: 'LinkedIn', score: 93, temperature: 'Hot', stage: 'Opportunity Created', budget: '$45,000', status: 'Slack Notified' },
  { id: 7, name: 'Michael Brown', company: 'PipelinePro', source: 'Outbound', score: 72, temperature: 'Warm', stage: 'Meeting Requested', budget: '$15,000', status: 'Email Sent' },
  { id: 8, name: 'Olivia Martin', company: 'Revenue Labs', source: 'Referral', score: 86, temperature: 'Hot', stage: 'Meeting Booked', budget: '$28,000', status: 'Confirmed' },
];

// TODO: Replace mock data with API endpoint data
export const recentActivity: ActivityItem[] = [
  { id: 1, action: 'Lead validated', lead: 'Ammar Khan', tool: 'ZeroBounce', status: 'Completed', time: '2 min ago' },
  { id: 2, action: 'AI score generated', lead: 'Sarah Mitchell', tool: 'AI Agent', status: 'Completed', time: '4 min ago' },
  { id: 3, action: 'Salesforce lead updated', lead: 'James Carter', tool: 'Salesforce', status: 'Completed', time: '7 min ago' },
  { id: 4, action: 'Calendly link sent', lead: 'Priya Sharma', tool: 'Gmail', status: 'Completed', time: '10 min ago' },
  { id: 5, action: 'Slack alert triggered', lead: 'Emma Wilson', tool: 'Slack', status: 'Completed', time: '13 min ago' },
  { id: 6, action: 'Duplicate lead blocked', lead: 'David Chen', tool: 'Salesforce', status: 'Completed', time: '18 min ago' },
  { id: 7, action: 'Follow-up email sent', lead: 'Michael Brown', tool: 'Gmail', status: 'Completed', time: '24 min ago' },
  { id: 8, action: 'Dashboard row synced', lead: 'Olivia Martin', tool: 'Google Sheets', status: 'Completed', time: '30 min ago' },
];

// TODO: Replace mock data with API endpoint data
export const leadDataRecords: LeadRecord[] = [
  { id: 1, name: 'Ammar Khan', email: 'ammar.khan@deltaprime.ai', company: 'Delta Prime AI Solutions', source: 'Website', score: 88, temperature: 'Hot', stage: 'Meeting Requested', budget: '$18,000', meetingStatus: 'Meeting Requested', crmStatus: 'Salesforce Updated' },
  { id: 2, name: 'Sarah Mitchell', email: 'sarah.mitchell@techflow.io', company: 'TechFlow Inc.', source: 'LinkedIn', score: 91, temperature: 'Hot', stage: 'Opportunity Created', budget: '$32,000', meetingStatus: 'Meeting Booked', crmStatus: 'Opportunity Created' },
  { id: 3, name: 'James Carter', email: 'james.carter@growthstack.co', company: 'GrowthStack Agency', source: 'Outbound', score: 76, temperature: 'Warm', stage: 'Qualified', budget: '$12,500', meetingStatus: 'Follow-up Needed', crmStatus: 'CRM Updated' },
  { id: 4, name: 'Priya Sharma', email: 'priya.sharma@nexuscommerce.com', company: 'Nexus Commerce', source: 'Referral', score: 84, temperature: 'Hot', stage: 'Meeting Booked', budget: '$24,000', meetingStatus: 'Meeting Booked', crmStatus: 'Confirmed' },
  { id: 5, name: 'David Chen', email: 'david.chen@orbitsaas.com', company: 'Orbit SaaS', source: 'Website', score: 69, temperature: 'Warm', stage: 'Nurture', budget: '$9,000', meetingStatus: 'Nurture', crmStatus: 'CRM Updated' },
  { id: 6, name: 'Emma Wilson', email: 'emma.wilson@scaleops.io', company: 'ScaleOps Group', source: 'LinkedIn', score: 93, temperature: 'Hot', stage: 'Opportunity Created', budget: '$45,000', meetingStatus: 'Meeting Booked', crmStatus: 'Slack Notified' },
  { id: 7, name: 'Michael Brown', email: 'michael.brown@pipelinepro.co', company: 'PipelinePro', source: 'Outbound', score: 72, temperature: 'Warm', stage: 'Meeting Requested', budget: '$15,000', meetingStatus: 'Meeting Requested', crmStatus: 'Email Sent' },
  { id: 8, name: 'Olivia Martin', email: 'olivia.martin@revenuelabs.com', company: 'Revenue Labs', source: 'Referral', score: 86, temperature: 'Hot', stage: 'Meeting Booked', budget: '$28,000', meetingStatus: 'Meeting Booked', crmStatus: 'Confirmed' },
  { id: 9, name: 'Ryan Thompson', email: 'ryan.t@cloudrise.io', company: 'CloudRise Technologies', source: 'LinkedIn', score: 79, temperature: 'Warm', stage: 'Qualified', budget: '$19,500', meetingStatus: 'Follow-up Needed', crmStatus: 'CRM Updated' },
  { id: 10, name: 'Zoe Patterson', email: 'zoe@apexgrowth.co', company: 'Apex Growth Partners', source: 'Website', score: 95, temperature: 'Hot', stage: 'Opportunity Created', budget: '$67,000', meetingStatus: 'Meeting Booked', crmStatus: 'Opportunity Created' },
  { id: 11, name: 'Marcus Lee', email: 'mlee@digitalvault.io', company: 'DigitalVault Inc.', source: 'Outbound', score: 64, temperature: 'Cold', stage: 'Nurture', budget: '$7,500', meetingStatus: 'Nurture', crmStatus: 'CRM Updated' },
  { id: 12, name: 'Aisha Patel', email: 'aisha.patel@nexagen.com', company: 'NexaGen Solutions', source: 'Referral', score: 82, temperature: 'Hot', stage: 'Meeting Requested', budget: '$22,000', meetingStatus: 'Meeting Requested', crmStatus: 'Salesforce Updated' },
  { id: 13, name: 'Carlos Rivera', email: 'carlos@revenuepeak.io', company: 'Revenue Peak Analytics', source: 'LinkedIn', score: 87, temperature: 'Hot', stage: 'Opportunity Created', budget: '$38,000', meetingStatus: 'Meeting Booked', crmStatus: 'Opportunity Created' },
  { id: 14, name: 'Natalie Brooks', email: 'natalie.b@streamlineops.com', company: 'StreamlineOps', source: 'Website', score: 71, temperature: 'Warm', stage: 'Qualified', budget: '$11,000', meetingStatus: 'Follow-up Needed', crmStatus: 'Email Sent' },
];

// TODO: Replace pipeline data with API endpoint data
export const pipelineStages: PipelineStage[] = [
  { stage: 'Captured', count: 1842, value: null, color: '#3B82F6', conversionFromPrev: 100 },
  { stage: 'Validated', count: 1320, value: null, color: '#6366F1', conversionFromPrev: 71.7 },
  { stage: 'Qualified', count: 642, value: 8100000, color: '#8B5CF6', conversionFromPrev: 48.6 },
  { stage: 'Mtg. Requested', count: 214, value: 3400000, color: '#A855F7', conversionFromPrev: 33.3 },
  { stage: 'Mtg. Booked', count: 98, value: 3200000, color: '#10B981', conversionFromPrev: 45.8 },
  { stage: 'Opportunity', count: 72, value: 2480000, color: '#059669', conversionFromPrev: 73.5 },
];

// TODO: Replace top deals with API endpoint data
export const topDeals: TopDeal[] = [
  { id: 1, name: 'Zoe Patterson', company: 'Apex Growth Partners', value: 67000, stage: 'Opportunity Created', score: 95, source: 'Website', closeDate: 'Jul 2024', temperature: 'Hot' },
  { id: 2, name: 'Emma Wilson', company: 'ScaleOps Group', value: 45000, stage: 'Opportunity Created', score: 93, source: 'LinkedIn', closeDate: 'Jul 2024', temperature: 'Hot' },
  { id: 3, name: 'Carlos Rivera', company: 'Revenue Peak Analytics', value: 38000, stage: 'Opportunity Created', score: 87, source: 'LinkedIn', closeDate: 'Aug 2024', temperature: 'Hot' },
  { id: 4, name: 'Sarah Mitchell', company: 'TechFlow Inc.', value: 32000, stage: 'Opportunity Created', score: 91, source: 'LinkedIn', closeDate: 'Jul 2024', temperature: 'Hot' },
  { id: 5, name: 'Olivia Martin', company: 'Revenue Labs', value: 28000, stage: 'Meeting Booked', score: 86, source: 'Referral', closeDate: 'Aug 2024', temperature: 'Hot' },
  { id: 6, name: 'Priya Sharma', company: 'Nexus Commerce', value: 24000, stage: 'Meeting Booked', score: 84, source: 'Referral', closeDate: 'Aug 2024', temperature: 'Hot' },
  { id: 7, name: 'Aisha Patel', company: 'NexaGen Solutions', value: 22000, stage: 'Meeting Requested', score: 82, source: 'Referral', closeDate: 'Sep 2024', temperature: 'Hot' },
  { id: 8, name: 'Ryan Thompson', company: 'CloudRise Technologies', value: 19500, stage: 'Qualified', score: 79, source: 'LinkedIn', closeDate: 'Sep 2024', temperature: 'Warm' },
  { id: 9, name: 'Ammar Khan', company: 'Delta Prime AI Solutions', value: 18000, stage: 'Meeting Requested', score: 88, source: 'Website', closeDate: 'Sep 2024', temperature: 'Hot' },
  { id: 10, name: 'Natalie Brooks', company: 'StreamlineOps', value: 11000, stage: 'Qualified', score: 71, source: 'Website', closeDate: 'Oct 2024', temperature: 'Warm' },
];

// TODO: Replace revenue targets with API endpoint data
export const revenueVsTarget: RevenueTarget[] = [
  { month: 'Jan', actual: 250000, target: 200000 },
  { month: 'Feb', actual: 520000, target: 480000 },
  { month: 'Mar', actual: 860000, target: 820000 },
  { month: 'Apr', actual: 1350000, target: 1200000 },
  { month: 'May', actual: 1920000, target: 1800000 },
  { month: 'Jun', actual: 2480000, target: 2400000 },
];

export interface Meeting {
  id: number;
  leadName: string;
  company: string;
  email: string;
  type: 'Discovery' | 'Demo' | 'Follow-up' | 'Proposal';
  date: string;
  time: string;
  duration: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled' | 'Rescheduled';
  platform: 'Calendly' | 'Google Meet' | 'Zoom';
  score: number;
  temperature: 'Hot' | 'Warm' | 'Cold';
  source: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri';
}

// TODO: Replace meetings with API endpoint data
export const meetingsData: Meeting[] = [
  { id: 1, leadName: 'Ammar Khan', company: 'Delta Prime AI Solutions', email: 'ammar.khan@deltaprime.ai', type: 'Discovery', date: 'Jul 7, 2025', time: '10:00 AM', duration: '30 min', status: 'Upcoming', platform: 'Calendly', score: 88, temperature: 'Hot', source: 'Website', day: 'Mon' },
  { id: 2, leadName: 'Sarah Mitchell', company: 'TechFlow Inc.', email: 'sarah.mitchell@techflow.io', type: 'Demo', date: 'Jul 7, 2025', time: '2:00 PM', duration: '45 min', status: 'Upcoming', platform: 'Google Meet', score: 91, temperature: 'Hot', source: 'LinkedIn', day: 'Mon' },
  { id: 3, leadName: 'James Carter', company: 'GrowthStack Agency', email: 'james.carter@growthstack.co', type: 'Follow-up', date: 'Jul 8, 2025', time: '9:00 AM', duration: '30 min', status: 'Upcoming', platform: 'Zoom', score: 76, temperature: 'Warm', source: 'Outbound', day: 'Tue' },
  { id: 4, leadName: 'Priya Sharma', company: 'Nexus Commerce', email: 'priya.sharma@nexuscommerce.com', type: 'Demo', date: 'Jul 8, 2025', time: '11:00 AM', duration: '45 min', status: 'Upcoming', platform: 'Calendly', score: 84, temperature: 'Hot', source: 'Referral', day: 'Tue' },
  { id: 5, leadName: 'Emma Wilson', company: 'ScaleOps Group', email: 'emma.wilson@scaleops.io', type: 'Proposal', date: 'Jul 8, 2025', time: '3:00 PM', duration: '60 min', status: 'Upcoming', platform: 'Google Meet', score: 93, temperature: 'Hot', source: 'LinkedIn', day: 'Tue' },
  { id: 6, leadName: 'David Chen', company: 'Orbit SaaS', email: 'david.chen@orbitsaas.com', type: 'Discovery', date: 'Jul 9, 2025', time: '10:30 AM', duration: '30 min', status: 'Completed', platform: 'Zoom', score: 69, temperature: 'Warm', source: 'Website', day: 'Wed' },
  { id: 7, leadName: 'Michael Brown', company: 'PipelinePro', email: 'michael.brown@pipelinepro.co', type: 'Demo', date: 'Jul 9, 2025', time: '2:00 PM', duration: '45 min', status: 'Upcoming', platform: 'Calendly', score: 72, temperature: 'Warm', source: 'Outbound', day: 'Wed' },
  { id: 8, leadName: 'Olivia Martin', company: 'Revenue Labs', email: 'olivia.martin@revenuelabs.com', type: 'Follow-up', date: 'Jul 9, 2025', time: '4:00 PM', duration: '30 min', status: 'Completed', platform: 'Google Meet', score: 86, temperature: 'Hot', source: 'Referral', day: 'Wed' },
  { id: 9, leadName: 'Ryan Thompson', company: 'CloudRise Technologies', email: 'ryan.t@cloudrise.io', type: 'Discovery', date: 'Jul 10, 2025', time: '9:30 AM', duration: '30 min', status: 'Cancelled', platform: 'Zoom', score: 79, temperature: 'Warm', source: 'LinkedIn', day: 'Thu' },
  { id: 10, leadName: 'Zoe Patterson', company: 'Apex Growth Partners', email: 'zoe@apexgrowth.co', type: 'Demo', date: 'Jul 10, 2025', time: '11:00 AM', duration: '60 min', status: 'Upcoming', platform: 'Calendly', score: 95, temperature: 'Hot', source: 'Website', day: 'Thu' },
  { id: 11, leadName: 'Marcus Lee', company: 'DigitalVault Inc.', email: 'mlee@digitalvault.io', type: 'Proposal', date: 'Jul 10, 2025', time: '2:30 PM', duration: '45 min', status: 'Completed', platform: 'Google Meet', score: 64, temperature: 'Cold', source: 'Outbound', day: 'Thu' },
  { id: 12, leadName: 'Aisha Patel', company: 'NexaGen Solutions', email: 'aisha.patel@nexagen.com', type: 'Discovery', date: 'Jul 11, 2025', time: '10:00 AM', duration: '30 min', status: 'Upcoming', platform: 'Calendly', score: 82, temperature: 'Hot', source: 'Referral', day: 'Fri' },
  { id: 13, leadName: 'Carlos Rivera', company: 'Revenue Peak Analytics', email: 'carlos@revenuepeak.io', type: 'Demo', date: 'Jul 11, 2025', time: '1:00 PM', duration: '45 min', status: 'Completed', platform: 'Zoom', score: 87, temperature: 'Hot', source: 'LinkedIn', day: 'Fri' },
  { id: 14, leadName: 'Natalie Brooks', company: 'StreamlineOps', email: 'natalie.b@streamlineops.com', type: 'Follow-up', date: 'Jul 11, 2025', time: '3:00 PM', duration: '30 min', status: 'Rescheduled', platform: 'Calendly', score: 71, temperature: 'Warm', source: 'Website', day: 'Fri' },
  { id: 15, leadName: 'Chris Park', company: 'DataSync AI', email: 'chris.park@datasync.ai', type: 'Discovery', date: 'Jul 11, 2025', time: '4:30 PM', duration: '30 min', status: 'Upcoming', platform: 'Google Meet', score: 89, temperature: 'Hot', source: 'LinkedIn', day: 'Fri' },
];

export const meetingTypeData = [
  { label: 'Discovery', value: 32, color: '#3B82F6' },
  { label: 'Demo', value: 28, color: '#8B5CF6' },
  { label: 'Follow-up', value: 24, color: '#10B981' },
  { label: 'Proposal', value: 14, color: '#F59E0B' },
];

export const meetingStatusData = [
  { label: 'Completed', value: 64, color: '#10B981' },
  { label: 'Upcoming', value: 24, color: '#3B82F6' },
  { label: 'Cancelled', value: 7, color: '#F43F5E' },
  { label: 'Rescheduled', value: 3, color: '#F59E0B' },
];

export const leadScoreDistribution = [
  { range: '< 70', count: 8, color: '#94A3B8' },
  { range: '70–79', count: 18, color: '#F59E0B' },
  { range: '80–89', count: 34, color: '#3B82F6' },
  { range: '90+', count: 14, color: '#10B981' },
];

export const monthlyMeetingTrend = [
  { month: 'Jan', booked: 48, attended: 41 },
  { month: 'Feb', booked: 62, attended: 55 },
  { month: 'Mar', booked: 71, attended: 64 },
  { month: 'Apr', booked: 84, attended: 76 },
  { month: 'May', booked: 91, attended: 83 },
  { month: 'Jun', booked: 98, attended: 88 },
];
