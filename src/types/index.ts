export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'student' | 'employer';
  university?: string;
  company?: string;
  verified: boolean;
  profileImage?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  description: string;
  requirements: string[];
  location: {
    type: 'on-campus' | 'off-campus';
    address?: string;
    distance?: number;
  };
  schedule: {
    timeSlots: ('morning' | 'afternoon' | 'evening' | 'weekend')[];
    hoursPerWeek: number;
    flexibleHours: boolean;
  };
  compensation: {
    type: 'hourly' | 'fixed' | 'stipend';
    amount: number;
    currency: string;
  };
  skills: string[];
  applicationDeadline: string;
  postedDate: string;
  employerId: string;
  status: 'open' | 'closed' | 'filled';
}

export interface Resume {
  id: string;
  userId: string;
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    linkedin?: string;
    website?: string;
  };
  education: Array<{
    id: string;
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate?: string;
    gpa?: number;
    description?: string;
  }>;
  experience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description: string;
    achievements?: string[];
  }>;
  skills: Array<{
    id: string;
    name: string;
    level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  }>;
  projects: Array<{
    id: string;
    title: string;
    description: string;
    url?: string;
    startDate?: string;
    endDate?: string;
    technologies: string[];
  }>;
}

export interface ApplicationStatus {
  id: string;
  jobId: string;
  userId: string;
  status: 'applied' | 'screening' | 'interviewing' | 'offered' | 'rejected' | 'accepted';
  appliedDate: string;
  lastUpdated: string;
  resumeId: string;
  coverLetter?: string;
}