import type { ApprovalRequest, User, Notification } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026024d', email: 'alice@example.com' },
  { id: 'user-2', name: 'Bob Williams', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d', email: 'bob@example.com' },
  { id: 'user-3', name: 'Charlie Brown', avatarUrl: 'https://i.pravatar.cc/150?u=a04258114e29026702d', email: 'charlie@example.com' },
  { id: 'user-4', name: 'Diana Prince', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026708c', email: 'diana@example.com' },
  { id: 'user-5', name: 'Ethan Hunt', avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026709a', email: 'ethan@example.com' },
];

export const requests: ApprovalRequest[] = [
  {
    id: 'REQ-001',
    title: 'Marketing Budget Q3 2024',
    description: 'Request for approval of the marketing budget for the third quarter of 2024. Includes proposed spending on digital campaigns, events, and content creation. Detailed breakdown is attached.',
    status: 'Pending',
    requester: users[2],
    approvers: [users[0], users[1]],
    notifiers: [users[3]],
    submittedDate: '2024-07-15T09:30:00Z',
    lastUpdatedDate: '2024-07-15T09:30:00Z',
    attachments: [{ name: 'Q3_Marketing_Budget.xlsx', url: '#' }],
    auditTrail: [
      { id: 'log-1-1', date: '2024-07-15T09:30:00Z', user: users[2], action: 'Submitted' },
    ],
  },
  {
    id: 'REQ-002',
    title: 'New Feature Launch: "Magic Sort"',
    description: 'Approval for the launch of the new "Magic Sort" feature. The feature has passed QA and is ready for deployment to production. All relevant teams have been notified.',
    status: 'Approved',
    requester: users[4],
    approvers: [users[0]],
    notifiers: [],
    submittedDate: '2024-07-12T14:00:00Z',
    lastUpdatedDate: '2024-07-13T10:15:00Z',
    attachments: [{ name: 'Magic_Sort_QA_Report.pdf', url: '#' }],
    auditTrail: [
      { id: 'log-2-1', date: '2024-07-12T14:00:00Z', user: users[4], action: 'Submitted' },
      { id: 'log-2-2', date: '2024-07-13T10:15:00Z', user: users[0], action: 'Approved', remarks: 'Looks good to go. Great work!' },
    ],
  },
  {
    id: 'REQ-003',
    title: 'Office Renovation Proposal',
    description: 'Proposal to renovate the main office space to create a more collaborative environment. Includes floor plans and cost estimates.',
    status: 'Rejected',
    requester: users[1],
    approvers: [users[0]],
    notifiers: [],
    submittedDate: '2024-07-10T11:45:00Z',
    lastUpdatedDate: '2024-07-11T16:20:00Z',
    attachments: [{ name: 'Renovation_Proposal.docx', url: '#' }, { name: 'Floor_Plans.pdf', url: '#' }],
    auditTrail: [
      { id: 'log-3-1', date: '2024-07-10T11:45:00Z', user: users[1], action: 'Submitted' },
      { id: 'log-3-2', date: '2024-07-11T16:20:00Z', user: users[0], action: 'Rejected', remarks: 'Costs are too high. Please find a more budget-friendly vendor.' },
    ],
  },
    {
    id: 'REQ-004',
    title: 'IT Server Upgrade',
    description: 'Request for upgrading the primary database server to a new model to handle increased traffic. This is critical for performance.',
    status: 'Pending',
    requester: users[3],
    approvers: [users[1]],
    notifiers: [users[0]],
    submittedDate: '2024-07-16T10:00:00Z',
    lastUpdatedDate: '2024-07-16T10:00:00Z',
    attachments: [{ name: 'Server_Upgrade_Specs.pdf', url: '#' }],
    auditTrail: [
      { id: 'log-4-1', date: '2024-07-16T10:00:00Z', user: users[3], action: 'Submitted' },
    ],
  },
  {
    id: 'REQ-005',
    title: 'Company Offsite Event Plan',
    description: 'Plan for the annual company offsite event. Seeking approval on the venue and agenda.',
    status: 'Approved',
    requester: users[2],
    approvers: [users[0]],
    notifiers: [],
    submittedDate: '2024-07-01T15:00:00Z',
    lastUpdatedDate: '2024-07-02T11:00:00Z',
    attachments: [{ name: 'Offsite_Event_Plan.pdf', url: '#' }],
    auditTrail: [
      { id: 'log-5-1', date: '2024-07-01T15:00:00Z', user: users[2], action: 'Submitted' },
      { id: 'log-5-2', date: '2024-07-02T11:00:00Z', user: users[0], action: 'Approved', remarks: 'Venue looks great. Proceed with booking.' },
    ],
  },
];

export const notifications: Notification[] = [
    {
        id: 'notif-1',
        title: 'Request REQ-002 Approved',
        description: 'Your request "New Feature Launch: \'Magic Sort\'" has been approved by Alice Johnson.',
        date: '2024-07-13T10:15:00Z',
        read: false,
    },
    {
        id: 'notif-2',
        title: 'Request REQ-003 Rejected',
        description: 'Your request "Office Renovation Proposal" has been rejected by Alice Johnson.',
        date: '2024-07-11T16:20:00Z',
        read: true,
    },
    {
        id: 'notif-3',
        title: 'New Request REQ-001 for Approval',
        description: 'A new request "Marketing Budget Q3 2024" from Charlie Brown is waiting for your approval.',
        date: '2024-07-15T09:30:00Z',
        read: false,
    }
]

export const getCurrentUser = (): User => users[0];
