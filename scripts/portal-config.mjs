export const defaultPortal = 'operations'

export const portalConfigs = {
  booking: {
    portalKey: 'booking',
    portalName: 'Booking Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Booking execution, updates, and travel service confirmations.',
    portalStorageNamespace: 'booking',
    portalSections: 'Booking',
  },
  'crm-sales': {
    portalKey: 'crm-sales',
    portalName: 'CRM / Sales Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Lead lifecycle, customer pipelines, and conversion workflows.',
    portalStorageNamespace: 'crm-sales',
    portalSections: 'CRM / Sales',
  },
  dashboard: {
    portalKey: 'dashboard',
    portalName: 'Dashboard Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Executive visibility across all dashboard domains.',
    portalStorageNamespace: 'dashboard',
    portalSections:
      'CRM / Sales,Marketing,Operations,Task Management,Inventory,Reports,Booking,Finance,Staff Management,Settings,Referral',
  },
  finance: {
    portalKey: 'finance',
    portalName: 'Finance Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Transactions, invoicing, compliance, and profitability tracking.',
    portalStorageNamespace: 'finance',
    portalSections: 'Finance',
  },
  inventory: {
    portalKey: 'inventory',
    portalName: 'Inventory Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Inventory contracts, availability, and supplier-backed assets.',
    portalStorageNamespace: 'inventory',
    portalSections: 'Inventory',
  },
  marketing: {
    portalKey: 'marketing',
    portalName: 'Marketing Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Campaign execution, segments, and attribution operations.',
    portalStorageNamespace: 'marketing',
    portalSections: 'Marketing',
  },
  operations: {
    portalKey: 'operations',
    portalName: 'Operations Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Delivery workflows, package operations, and fulfillment controls.',
    portalStorageNamespace: 'operations',
    portalSections: 'Operations',
  },
  referral: {
    portalKey: 'referral',
    portalName: 'Referral Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Referral pipeline operations and reward monitoring.',
    portalStorageNamespace: 'referral',
    portalSections: 'Referral',
  },
  reports: {
    portalKey: 'reports',
    portalName: 'Reports Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Cross-functional reporting and performance intelligence.',
    portalStorageNamespace: 'reports',
    portalSections: 'Reports',
  },
  settings: {
    portalKey: 'settings',
    portalName: 'Settings Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Platform configuration, channels, and governance settings.',
    portalStorageNamespace: 'settings',
    portalSections: 'Settings',
  },
  'staff-management': {
    portalKey: 'staff-management',
    portalName: 'Staff Management Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Roles, departments, and workforce operations.',
    portalStorageNamespace: 'staff-management',
    portalSections: 'Staff Management',
  },
  'task-management': {
    portalKey: 'task-management',
    portalName: 'Task Management Portal',
    portalProduct: 'Trinix CRM',
    portalSubtitle: 'Task assignment, ownership tracking, and execution queues.',
    portalStorageNamespace: 'task-management',
    portalSections: 'Task Management',
  },
}

export const listPortalKeys = () => Object.keys(portalConfigs).sort()

export const getPortalConfig = (portal) => {
  const key = (portal ?? '').trim().toLowerCase()
  return portalConfigs[key]
}
