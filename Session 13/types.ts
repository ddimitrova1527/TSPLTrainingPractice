// The only statuses a request may have
export type Status = 'Submitted' | 'In Review' | 'Resolved';

// The only roles a user may have
export type Role = 'Citizen' | 'Clerk' | 'Supervisor';

// A request that a citizen sends to the city
export type ServiceRequest = {
  // Unique number of the request
  id: number;
  // Short text describing the problem
  title: string;
  // Group of the problem, e.g. Lighting
  category: string;
  // 1 = most urgent
  priority: number;
  // Current status of the request
  status: Status;
  // Who works on it (optional, may be empty)
  assignee?: string | null;
};

// A person who sends requests
export type Citizen = {
  // Unique number of the citizen
  id: number;
  // Full name
  name: string;
  // Email address
  email: string;
  // Phone number
  phone: string;
};

// A file attached to a request
export type Attachment = {
  // Unique number of the attachment
  id: number;
  // Name of the file
  fileName: string;
  // Size of the file in kilobytes
  fileSizeKB: number;
  // Type of the file, e.g. image/png
  fileType: string;
};

// A user of the system, stored in users.json
export type User = {
  // Login email
  email: string;
  // Role of the user
  role: Role;
};
