export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
};

export type RequestStatus = 'Pending' | 'Approved' | 'Rejected' | 'Reverted';

export type AuditLog = {
  id: string;
  date: string;
  user: User;
  action: string;
  remarks?: string;
};

export type ApprovalRequest = {
  id: string;
  title: string;
  description: string;
  status: RequestStatus;
  requester: User;
  approvers: User[];
  notifiers: User[];
  submittedDate: string;
  lastUpdatedDate: string;
  attachments: { name: string; url: string }[];
  auditTrail: AuditLog[];
};

export type Notification = {
  id: string;
  title: string;
  description: string;
  date: string;
  read: boolean;
};
