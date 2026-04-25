export const mockLeads = [
  { id: 'L001', name: 'Mohammed Al Rashid', email: 'mal.rashid@gmail.com', phone: '+971 50 123 4567', source: 'Website', status: 'Hot', stage: 'Qualified', property: 'Barari Palace BP-2405', budget: 3200000, agent: 'Sarah Chen', date: '2026-04-20', notes: 'Interested in 3BR, cash buyer', nationality: 'UAE' },
  { id: 'L002', name: 'Elena Petrov', email: 'e.petrov@outlook.com', phone: '+7 916 555 0101', source: 'Referral', status: 'Warm', stage: 'Proposal', property: 'Creek Vista CV-1102', budget: 2100000, agent: 'James Wright', date: '2026-04-19', notes: 'Needs mortgage pre-approval', nationality: 'Russian' },
  { id: 'L003', name: 'Karim Mansour', email: 'karim.m@yahoo.com', phone: '+20 100 234 5678', source: 'Social Media', status: 'Hot', stage: 'Negotiation', property: 'Palm Tower PT-3301', budget: 5500000, agent: 'Sarah Chen', date: '2026-04-18', notes: 'Looking for investment opportunity', nationality: 'Egyptian' },
  { id: 'L004', name: 'Priya Sharma', email: 'priya.s@corp.in', phone: '+91 98765 43210', source: 'Property Portal', status: 'Warm', stage: 'Contacted', property: 'Downtown Luxe DL-0807', budget: 1800000, agent: 'Aisha Al Mansoori', date: '2026-04-17', notes: 'First-time buyer, needs guidance', nationality: 'Indian' },
  { id: 'L005', name: 'David Chen', email: 'd.chen@hk.com', phone: '+852 9876 5432', source: 'Website', status: 'Cold', stage: 'New', property: 'Marina Heights MH-2201', budget: 4200000, agent: 'James Wright', date: '2026-04-16', notes: 'Investor, looking at ROI', nationality: 'Chinese' },
  { id: 'L006', name: 'Fatima Al Zaabi', email: 'fatima.z@emirates.ae', phone: '+971 55 987 6543', source: 'Walk-in', status: 'Hot', stage: 'Contract', property: 'Barari Palace BP-1812', budget: 2800000, agent: 'Aisha Al Mansoori', date: '2026-04-15', notes: 'Upgrading family home', nationality: 'UAE' },
  { id: 'L007', name: 'Alexei Volkov', email: 'a.volkov@biz.ru', phone: '+7 495 777 8899', source: 'Referral', status: 'Warm', stage: 'Viewing', property: 'JBR Residences JR-4401', budget: 6800000, agent: 'Sarah Chen', date: '2026-04-14', notes: 'Prefers sea view units', nationality: 'Russian' },
  { id: 'L008', name: 'Omar Hassan', email: 'o.hassan@kw.com', phone: '+965 9900 1234', source: 'Property Portal', status: 'Cold', stage: 'New', property: 'Business Bay BB-0501', budget: 950000, agent: 'James Wright', date: '2026-04-13', notes: 'Studio or 1BR only', nationality: 'Kuwaiti' },
];

export const mockDeals = [
  { id: 'D001', title: 'Barari Palace BP-2405', client: 'Mohammed Al Rashid', value: 3200000, stage: 'Negotiation', agent: 'Sarah Chen', property: 'Barari Palace', unit: 'BP-2405', daysInStage: 5, progress: 65, closingDate: '2026-05-30' },
  { id: 'D002', title: 'Creek Vista CV-1102', client: 'Elena Petrov', value: 2100000, stage: 'Proposal', agent: 'James Wright', property: 'Creek Vista', unit: 'CV-1102', daysInStage: 8, progress: 45, closingDate: '2026-06-15' },
  { id: 'D003', title: 'Palm Tower PT-3301', client: 'Karim Mansour', value: 5500000, stage: 'Negotiation', agent: 'Sarah Chen', property: 'Palm Tower', unit: 'PT-3301', daysInStage: 3, progress: 70, closingDate: '2026-05-20' },
  { id: 'D004', title: 'Barari Palace BP-1812', client: 'Fatima Al Zaabi', value: 2800000, stage: 'Contract', agent: 'Aisha Al Mansoori', property: 'Barari Palace', unit: 'BP-1812', daysInStage: 2, progress: 88, closingDate: '2026-04-30' },
  { id: 'D005', title: 'Marina Heights MH-2201', client: 'David Chen', value: 4200000, stage: 'Viewing', agent: 'James Wright', property: 'Marina Heights', unit: 'MH-2201', daysInStage: 12, progress: 30, closingDate: '2026-07-01' },
  { id: 'D006', title: 'Downtown Luxe DL-0807', client: 'Priya Sharma', value: 1800000, stage: 'New', agent: 'Aisha Al Mansoori', property: 'Downtown Luxe', unit: 'DL-0807', daysInStage: 1, progress: 10, closingDate: '2026-08-01' },
  { id: 'D007', title: 'JBR Residences JR-4401', client: 'Alexei Volkov', value: 6800000, stage: 'Viewing', agent: 'Sarah Chen', property: 'JBR Residences', unit: 'JR-4401', daysInStage: 4, progress: 25, closingDate: '2026-06-30' },
  { id: 'D008', title: 'Creek Vista CV-0302', client: 'Omar Hassan', value: 950000, stage: 'New', agent: 'James Wright', property: 'Creek Vista', unit: 'CV-0302', daysInStage: 0, progress: 5, closingDate: '2026-09-01' },
];

export const mockProperties = [
  { id: 'P001', name: 'Barari Palace', unit: 'BP-2405', type: '3BR Apartment', location: 'Al Barari, Dubai', price: 3200000, sqft: 2100, pricePerSqft: 1524, bedrooms: 3, bathrooms: 3, status: 'Available', floor: 24, handover: 'Dec 2028', developer: 'Barari Properties', amenities: ['Pool', 'Gym', 'Concierge', 'Parking'] },
  { id: 'P002', name: 'Barari Palace', unit: 'BP-1812', type: '2BR Apartment', location: 'Al Barari, Dubai', price: 2800000, sqft: 1750, pricePerSqft: 1600, bedrooms: 2, bathrooms: 2, status: 'Reserved', floor: 18, handover: 'Dec 2028', developer: 'Barari Properties', amenities: ['Pool', 'Gym', 'Concierge'] },
  { id: 'P003', name: 'Creek Vista', unit: 'CV-1102', type: '3BR Penthouse', location: 'Dubai Creek Harbour', price: 2100000, sqft: 1680, pricePerSqft: 1250, bedrooms: 3, bathrooms: 2, status: 'Available', floor: 11, handover: 'Jun 2027', developer: 'Emaar', amenities: ['Pool', 'Gym', 'Kids Play'] },
  { id: 'P004', name: 'Palm Tower', unit: 'PT-3301', type: '4BR Villa', location: 'Palm Jumeirah', price: 5500000, sqft: 3800, pricePerSqft: 1447, bedrooms: 4, bathrooms: 5, status: 'Available', floor: 33, handover: 'Mar 2027', developer: 'Nakheel', amenities: ['Private Pool', 'Beach Access', 'Marina'] },
  { id: 'P005', name: 'Marina Heights', unit: 'MH-2201', type: '3BR Apartment', location: 'Dubai Marina', price: 4200000, sqft: 2400, pricePerSqft: 1750, bedrooms: 3, bathrooms: 3, status: 'Available', floor: 22, handover: 'Ready', developer: 'Select Group', amenities: ['Pool', 'Gym', 'Spa', 'Marina View'] },
  { id: 'P006', name: 'Downtown Luxe', unit: 'DL-0807', type: '1BR Apartment', location: 'Downtown Dubai', price: 1800000, sqft: 850, pricePerSqft: 2118, bedrooms: 1, bathrooms: 2, status: 'Available', floor: 8, handover: 'Ready', developer: 'Emaar', amenities: ['Pool', 'Gym', 'Burj Khalifa View'] },
  { id: 'P007', name: 'JBR Residences', unit: 'JR-4401', type: '5BR Penthouse', location: 'JBR, Dubai Marina', price: 6800000, sqft: 4800, pricePerSqft: 1417, bedrooms: 5, bathrooms: 5, status: 'Available', floor: 44, handover: 'Ready', developer: 'Dubai Properties', amenities: ['Private Pool', 'Sea View', 'Butler Service'] },
  { id: 'P008', name: 'Business Bay', unit: 'BB-0501', type: 'Studio', location: 'Business Bay', price: 950000, sqft: 450, pricePerSqft: 2111, bedrooms: 0, bathrooms: 1, status: 'Sold', floor: 5, handover: 'Ready', developer: 'Damac', amenities: ['Pool', 'Gym'] },
];

export const mockContacts = [
  { id: 'C001', name: 'Mohammed Al Rashid', type: 'Buyer', email: 'mal.rashid@gmail.com', phone: '+971 50 123 4567', nationality: 'UAE', budget: 3200000, agent: 'Sarah Chen', deals: 1, lastContact: '2026-04-20', notes: 'VIP client, cash buyer. Referred by Sheikh Ahmed.', tags: ['VIP', 'Cash Buyer', 'Residential'] },
  { id: 'C002', name: 'Elena Petrov', type: 'Buyer', email: 'e.petrov@outlook.com', phone: '+7 916 555 0101', nationality: 'Russian', budget: 2100000, agent: 'James Wright', deals: 1, lastContact: '2026-04-19', notes: 'Needs mortgage. Works with FAB bank.', tags: ['Mortgage', 'Long-term'] },
  { id: 'C003', name: 'Karim Mansour', type: 'Investor', email: 'karim.m@yahoo.com', phone: '+20 100 234 5678', nationality: 'Egyptian', budget: 10000000, agent: 'Sarah Chen', deals: 3, lastContact: '2026-04-18', notes: 'Portfolio investor. Targets 8%+ ROI.', tags: ['Investor', 'High Value', 'Repeat Client'] },
  { id: 'C004', name: 'Priya Sharma', type: 'Buyer', email: 'priya.s@corp.in', phone: '+91 98765 43210', nationality: 'Indian', budget: 1800000, agent: 'Aisha Al Mansoori', deals: 0, lastContact: '2026-04-17', notes: 'First-time buyer. Needs full guidance on process.', tags: ['First-time', 'End-user'] },
  { id: 'C005', name: 'Fatima Al Zaabi', type: 'Buyer', email: 'fatima.z@emirates.ae', phone: '+971 55 987 6543', nationality: 'UAE', budget: 2800000, agent: 'Aisha Al Mansoori', deals: 1, lastContact: '2026-04-15', notes: 'Local UAE national. Eligible for govt. housing loan.', tags: ['UAE National', 'Upgrader'] },
  { id: 'C006', name: 'Alexei Volkov', type: 'Investor', email: 'a.volkov@biz.ru', phone: '+7 495 777 8899', nationality: 'Russian', budget: 15000000, agent: 'Sarah Chen', deals: 2, lastContact: '2026-04-14', notes: 'Very high net worth. Prefers off-plan.', tags: ['UHNW', 'Investor', 'Off-plan'] },
];

export const mockAgents = [
  { id: 'A001', name: 'Sarah Chen', role: 'Senior Agent', deals: 12, revenue: 8400000, leads: 24, conversion: 50, avatar: 'SC' },
  { id: 'A002', name: 'James Wright', role: 'Agent', deals: 8, revenue: 5200000, leads: 18, conversion: 44, avatar: 'JW' },
  { id: 'A003', name: 'Aisha Al Mansoori', role: 'Senior Agent', deals: 10, revenue: 7100000, leads: 20, conversion: 50, avatar: 'AA' },
  { id: 'A004', name: 'Ravi Kumar', role: 'Junior Agent', deals: 4, revenue: 2100000, leads: 15, conversion: 27, avatar: 'RK' },
];

export const mockActivities = [
  { id: 'AC001', type: 'deal', icon: '🤝', text: 'Sarah Chen moved Barari Palace BP-1812 to Contract stage', time: '2 min ago', color: 'gold' },
  { id: 'AC002', type: 'lead', icon: '👤', text: 'New lead from Property Portal: Omar Hassan', time: '18 min ago', color: 'cyan' },
  { id: 'AC003', type: 'email', icon: '📧', text: 'Proposal sent to Alexei Volkov for JBR Residences JR-4401', time: '1 hr ago', color: 'purple' },
  { id: 'AC004', type: 'viewing', icon: '🏠', text: 'Viewing scheduled: David Chen — Marina Heights MH-2201', time: '2 hrs ago', color: 'green' },
  { id: 'AC005', type: 'payment', icon: '💰', text: 'Down payment received: Fatima Al Zaabi — AED 420,000', time: '3 hrs ago', color: 'gold' },
  { id: 'AC006', type: 'note', icon: '📝', text: 'Note added by Aisha Al Mansoori for Priya Sharma', time: '5 hrs ago', color: 'orange' },
];

export const mockTasks = [
  { id: 'T001', title: 'Follow up with Mohammed Al Rashid on DLD payment', priority: 'High', due: '2026-04-26', assignee: 'Sarah Chen', related: 'D001', done: false },
  { id: 'T002', title: 'Prepare SPA documents for Fatima Al Zaabi', priority: 'High', due: '2026-04-25', assignee: 'Aisha Al Mansoori', related: 'D004', done: false },
  { id: 'T003', title: 'Schedule viewing for David Chen — Marina Heights', priority: 'Medium', due: '2026-04-27', assignee: 'James Wright', related: 'D005', done: false },
  { id: 'T004', title: 'Send monthly payment reminder to Karim Mansour', priority: 'Medium', due: '2026-04-28', assignee: 'Sarah Chen', related: 'D003', done: false },
  { id: 'T005', title: 'Update CRM with Alexei Volkov viewing notes', priority: 'Low', due: '2026-04-26', assignee: 'Sarah Chen', related: 'L007', done: true },
  { id: 'T006', title: 'Prepare property comparison report for Elena Petrov', priority: 'Medium', due: '2026-04-29', assignee: 'James Wright', related: 'D002', done: false },
  { id: 'T007', title: 'Qualify incoming lead from Bayut portal', priority: 'High', due: '2026-04-25', assignee: 'Ravi Kumar', related: 'L008', done: false },
];

export const mockRevenueData = [
  { month: 'Nov', revenue: 4200000, deals: 3 },
  { month: 'Dec', revenue: 6800000, deals: 5 },
  { month: 'Jan', revenue: 3900000, deals: 3 },
  { month: 'Feb', revenue: 7200000, deals: 6 },
  { month: 'Mar', revenue: 5100000, deals: 4 },
  { month: 'Apr', revenue: 9400000, deals: 7 },
];

export const mockLeadSources = [
  { name: 'Website', value: 32, color: '#b2997a' },
  { name: 'Referral', value: 24, color: '#00d4ff' },
  { name: 'Property Portal', value: 22, color: '#30d158' },
  { name: 'Social Media', value: 14, color: '#bf5af2' },
  { name: 'Walk-in', value: 8, color: '#ff9f0a' },
];

export const mockMessages = [
  { id: 'M001', from: 'Mohammed Al Rashid', email: 'mal.rashid@gmail.com', subject: 'Re: Barari Palace BP-2405 — Payment Plan', preview: 'Thank you for the breakdown. I would like to proceed with the 20% down payment option...', time: '10:32 AM', unread: true, type: 'email', thread: 3 },
  { id: 'M002', from: 'Elena Petrov', email: 'e.petrov@outlook.com', subject: 'Creek Vista — Unit Availability', preview: 'Hi, I wanted to check if CV-1102 is still available and if we can arrange a viewing this week?', time: '9:15 AM', unread: true, type: 'email', thread: 1 },
  { id: 'M003', from: 'Karim Mansour', email: 'karim.m@yahoo.com', subject: 'Investment Portfolio — ROI Analysis', preview: 'Please send me the expected rental yield for the Palm Tower unit.', time: 'Yesterday', unread: false, type: 'email', thread: 5 },
  { id: 'M004', from: 'Priya Sharma', email: 'priya.s@corp.in', subject: 'Mortgage Pre-Approval Documents', preview: 'I have attached the required documents for the mortgage pre-approval process...', time: 'Yesterday', unread: false, type: 'email', thread: 2 },
  { id: 'M005', from: 'Alexei Volkov', email: 'a.volkov@biz.ru', subject: 'JBR Penthouse — Final Offer', preview: 'We are prepared to make our final offer for JR-4401. Please let me know your availability to discuss.', time: 'Apr 23', unread: false, type: 'email', thread: 8 },
];

export const PIPELINE_STAGES = ['New', 'Viewing', 'Proposal', 'Negotiation', 'Contract', 'Closed'];
export const LEAD_STAGES = ['New', 'Contacted', 'Qualified', 'Viewing', 'Proposal', 'Negotiation', 'Won', 'Lost'];

export const formatAED = (v: number): string => {
  if (v >= 1000000) return `AED ${(v / 1000000).toFixed(2)}M`;
  if (v >= 1000) return `AED ${Math.round(v).toLocaleString('en-US')}`;
  return `AED ${v}`;
};

export const formatAEDFull = (v: number): string =>
  `AED ${Math.round(v).toLocaleString('en-US')}`;
