const statuses = {
  order: ['Pending', 'Approved', 'Dispatched', 'Completed', 'Hold'],
  admin: ['Active', 'Pending', 'Blocked', 'Inactive'],
  master: ['Active', 'Inactive', 'Draft', 'Archived'],
  report: ['Ready', 'Processing', 'Reviewed', 'Archived'],
  system: ['Active', 'Queued', 'Failed', 'Synced'],
  dashboard: ['Pending', 'Approved', 'Completed', 'Hold'],
};

const people = [
  'Akash Kumar',
  'Suman Kumari',
  'Karan Singh',
  'Anjali Singh',
  'Riya Sharma',
  'Sanjay Prasad',
  'Neha Verma',
  'Vikram Yadav',
];

const partners = [
  'Magadh Foods',
  'Nalanda Retail',
  'Sitamarhi Store',
  'Patna Depot',
  'Gaya Traders',
  'Mithila Mart',
  'Vaishali Supply',
  'Bihar Sharif Hub',
];

const districts = [
  'Patna',
  'Nalanda',
  'Gaya',
  'Sitamarhi',
  'Vaishali',
  'Muzaffarpur',
  'Bhagalpur',
  'Darbhanga',
];

const menuDefinitions = [
  ['dashboard', 'Dashboard', 'dashboard', 'Operations', 'grid'],
  ['cash-order', 'Cash Order', 'order', 'Operations', 'cash'],
  ['partner-order', 'Partner Order', 'order', 'Operations', 'users'],
  ['warehouse-order', 'Warehouse Order', 'order', 'Operations', 'warehouse'],
  ['store-order', 'Store Order', 'order', 'Operations', 'store'],
  ['warehouse-queue', 'Warehouse Queue', 'order', 'Operations', 'queue'],
  ['waste-po', 'Waste PO', 'order', 'Operations', 'cycle'],
  ['order-billing', 'Order Billing', 'billing', 'Finance', 'receipt'],
  ['manual-invoice', 'Manual Invoice', 'billing', 'Finance', 'receipt'],
  ['gift', 'Gift', 'order', 'Finance', 'gift'],
  ['performance-reportq', 'Performance Reportq', 'report', 'Reports', 'chart'],
  ['parking-list', 'Parking List', 'master', 'Reports', 'grid'],
  ['vehicle-list', 'Vehicle List', 'master', 'Reports', 'vehicle'],
  ['legal', 'Legal', 'admin', 'Admin', 'grid'],
  ['report', 'Report', 'report', 'Admin', 'chart'],
  ['developer', 'Developer', 'admin', 'Admin', 'grid'],
  ['user-management', 'User Management', 'admin', 'Users', 'users'],
  ['erp-user', 'ERP User', 'admin', 'Users', 'users'],
  ['oauth-applications', 'OAuth Applications', 'system', 'Users', 'key'],
  ['roles', 'Roles', 'admin', 'Users', 'shield'],
  ['permissions', 'Permissions', 'admin', 'Users', 'shield'],
  ['products', 'Products', 'master', 'Masters', 'grid'],
  ['categories', 'Categories', 'master', 'Masters', 'grid'],
  ['district', 'District', 'master', 'Masters', 'grid'],
  ['master-vehicle', 'Master Vehicle', 'master', 'Masters', 'vehicle'],
  ['warehouse', 'Warehouse', 'master', 'Masters', 'warehouse'],
  ['company', 'Company', 'master', 'Masters', 'grid'],
  ['notification', 'Notification', 'system', 'System', 'bell'],
  ['options', 'Options', 'system', 'System', 'grid'],
  ['pages', 'Pages', 'system', 'System', 'grid'],
  ['devices', 'Devices', 'system', 'System', 'device'],
  ['otp-purpose', 'OTP Purpose', 'system', 'System', 'key'],
  ['logs', 'Logs', 'system', 'System', 'list'],
  ['user-firebase', 'User Firebase', 'system', 'System', 'users'],
];

export const brand = {
  name: 'Magadh',
  version: 'V: 1.3.23',
  account: {
    name: 'Akash Kumar',
    email: 'akash@magadh.com',
    initials: 'AK',
  },
};

export const menuItems = menuDefinitions.map(([id, label, type, group, icon]) => ({
  id,
  label,
  type,
  group,
  icon,
  apiResource: `/api/${id}`,
}));

const columnSets = {
  dashboard: [
    { key: 'serial', label: '#', width: '57px' },
    { key: 'reference', label: 'Reference', width: '150px' },
    { key: 'name', label: 'Name', width: '220px' },
    { key: 'district', label: 'District', width: '160px' },
    { key: 'status', label: 'Status', width: '170px' },
    { key: 'owner', label: 'User', width: '160px' },
    { key: 'updated', label: 'Updated', width: '150px' },
    { key: 'actions', label: '', width: '90px' },
  ],
  order: [
    { key: 'serial', label: '#', width: '57px' },
    { key: 'reference', label: 'Order ID', width: '150px' },
    { key: 'name', label: 'Partner / Store', width: '230px' },
    { key: 'district', label: 'District', width: '160px' },
    { key: 'amount', label: 'Amount', width: '140px' },
    { key: 'status', label: 'Status', width: '170px' },
    { key: 'owner', label: 'Updated By', width: '160px' },
    { key: 'actions', label: '', width: '90px' },
  ],
  billing: [
    { key: 'serial', label: '#', width: '57px' },
    { key: 'reference', label: 'Invoice ID', width: '160px' },
    { key: 'name', label: 'Customer', width: '230px' },
    { key: 'amount', label: 'Billing Amount', width: '170px' },
    { key: 'status', label: 'Status', width: '170px' },
    { key: 'owner', label: 'Raised By', width: '160px' },
    { key: 'updated', label: 'Updated', width: '150px' },
    { key: 'actions', label: '', width: '90px' },
  ],
  admin: [
    { key: 'serial', label: '#', width: '57px' },
    { key: 'name', label: 'Name', width: '230px' },
    { key: 'email', label: 'Email', width: '260px' },
    { key: 'role', label: 'Role', width: '150px' },
    { key: 'status', label: 'Status', width: '150px' },
    { key: 'updated', label: 'Last Active', width: '170px' },
    { key: 'actions', label: '', width: '90px' },
  ],
  master: [
    { key: 'serial', label: '#', width: '57px' },
    { key: 'name', label: 'Name', width: '250px' },
    { key: 'code', label: 'Code', width: '150px' },
    { key: 'district', label: 'District', width: '180px' },
    { key: 'status', label: 'Status', width: '150px' },
    { key: 'updated', label: 'Updated', width: '170px' },
    { key: 'actions', label: '', width: '90px' },
  ],
  report: [
    { key: 'serial', label: '#', width: '57px' },
    { key: 'reference', label: 'Report ID', width: '160px' },
    { key: 'name', label: 'Report Name', width: '260px' },
    { key: 'district', label: 'Scope', width: '170px' },
    { key: 'status', label: 'Status', width: '150px' },
    { key: 'owner', label: 'Owner', width: '160px' },
    { key: 'updated', label: 'Updated', width: '150px' },
    { key: 'actions', label: '', width: '90px' },
  ],
  system: [
    { key: 'serial', label: '#', width: '57px' },
    { key: 'reference', label: 'Key', width: '170px' },
    { key: 'name', label: 'Name', width: '250px' },
    { key: 'status', label: 'Status', width: '150px' },
    { key: 'owner', label: 'Owner', width: '160px' },
    { key: 'updated', label: 'Updated', width: '170px' },
    { key: 'actions', label: '', width: '90px' },
  ],
};

const tabsByType = {
  dashboard: ['All', 'Pending', 'Approved', 'Completed', 'Hold'],
  order: ['All', 'Pending', 'Approved', 'Dispatched', 'Completed'],
  billing: ['All', 'Pending', 'Approved', 'Completed', 'Hold'],
  admin: ['All', 'Active', 'Pending', 'Blocked', 'Inactive'],
  master: ['All', 'Active', 'Inactive', 'Draft', 'Archived'],
  report: ['All', 'Ready', 'Processing', 'Reviewed', 'Archived'],
  system: ['All', 'Active', 'Queued', 'Failed', 'Synced'],
};

const titleMap = {
  dashboard: ['Total Modules', 'Active Orders', 'Pending Approvals', 'Today Completed'],
  order: ['Total Orders', 'Approved Orders', 'Pending Orders', 'On Hold'],
  billing: ['Total Invoices', 'Approved Bills', 'Pending Bills', 'On Hold'],
  admin: ['Total Users', 'Active Users', 'Pending Users', 'Blocked Users'],
  master: ['Total Records', 'Active Records', 'Draft Records', 'Archived Records'],
  report: ['Total Reports', 'Ready Reports', 'Processing', 'Reviewed'],
  system: ['Total Jobs', 'Synced', 'Queued', 'Failed'],
};

const tones = [
  { icon: 'metric-blue', bg: '#dbeafe', fg: '#2563eb', border: '#3b82f6' },
  { icon: 'metric-green', bg: '#dcfce7', fg: '#16a34a', border: '#22c55e' },
  { icon: 'metric-purple', bg: '#f3e8ff', fg: '#9333ea', border: '#9333ea' },
  { icon: 'metric-red', bg: '#fee2e2', fg: '#dc2626', border: '#dc2626' },
];

function numberFor(index, type) {
  const base = {
    dashboard: 8881,
    order: 1264,
    billing: 842,
    admin: 214,
    master: 521,
    report: 96,
    system: 128,
  }[type] || 100;
  return new Intl.NumberFormat('en-IN').format(base - index * 37);
}

function prefixFor(label) {
  return label
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .replace(/[^A-Z]/gi, '')
    .toUpperCase()
    .slice(0, 3);
}

function createCards(item) {
  const titles = titleMap[item.type] || titleMap.master;
  return titles.map((title, index) => ({
    id: `${item.id}-metric-${index}`,
    title,
    value: numberFor(index, item.type),
    ...tones[index % tones.length],
  }));
}

function createRows(item) {
  const type = item.type === 'billing' ? 'order' : item.type;
  const pool = statuses[type] || statuses.master;
  const prefix = prefixFor(item.label || 'MGD');

  return Array.from({ length: item.id === 'dashboard' ? 12 : 18 }, (_, index) => {
    const serial = index + 1;
    const name = item.type === 'admin'
      ? people[index % people.length]
      : item.type === 'system'
        ? `${item.label} Service ${serial}`
        : `${partners[index % partners.length]} ${item.type === 'report' ? 'Summary' : ''}`.trim();
    const status = pool[index % pool.length];

    return {
      serial,
      reference: `${prefix}${String(2600 + serial).padStart(4, '0')}`,
      name,
      district: districts[index % districts.length],
      amount: `Rs. ${new Intl.NumberFormat('en-IN').format(12500 + index * 1730)}`,
      status,
      owner: people[(index + 2) % people.length],
      updated: `${2 + index}h ago`,
      email: `${name.toLowerCase().replace(/[^a-z]+/g, '.').replace(/\.$/, '')}@magadh.com`,
      role: ['Admin', 'Manager', 'Operator', 'Viewer'][index % 4],
      code: `${prefix}-${String(100 + serial).padStart(3, '0')}`,
      actions: '',
      rowType: type,
    };
  });
}

function createPage(item) {
  const entityName = item.label.replace(/ List$/i, '');

  return {
    ...item,
    title: item.label,
    entityName,
    cards: createCards(item),
    tabs: tabsByType[item.type] || tabsByType.master,
    columns: columnSets[item.type] || columnSets.master,
    rows: createRows(item),
    actions: [
      { id: 'create', label: item.id === 'dashboard' ? 'Create Order' : `Create ${entityName}` },
      { id: 'import', label: 'Import' },
      { id: 'export', label: 'Export' },
      { id: 'more', label: 'More', iconOnly: true },
    ],
  };
}

const profilePage = {
  id: 'profile',
  label: 'Profile',
  title: 'Profile',
  type: 'admin',
  group: 'Account',
  icon: 'users',
  apiResource: '/api/profile',
  entityName: 'Profile',
  cards: [
    { id: 'profile-email', title: 'Email', value: 'akash@magadh.com', ...tones[0] },
    { id: 'profile-phone', title: 'Phone', value: '9876554321', ...tones[1] },
    { id: 'profile-address', title: 'Address', value: 'Bihar Sharif', ...tones[2] },
    { id: 'profile-role', title: 'Access', value: 'Admin', ...tones[3] },
  ],
  tabs: ['All', 'Active', 'Reviewed'],
  columns: columnSets.admin,
  rows: createRows({ id: 'profile', label: 'Profile', type: 'admin' }).slice(0, 8),
  actions: [
    { id: 'edit', label: 'Update Profile' },
    { id: 'export', label: 'Export' },
    { id: 'more', label: 'More', iconOnly: true },
  ],
};

export const pageConfigs = {
  ...Object.fromEntries(menuItems.map((item) => [item.id, createPage(item)])),
  profile: profilePage,
};
