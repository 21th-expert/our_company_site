export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Internship';
  category: string;
  salary_min?: number;
  salary_max?: number;
  description: string;
  requirements: string;
  benefits?: string;
  is_active: boolean;
  created_at: string;
}

export interface Application {
  id: number;
  job_id: number;
  full_name: string;
  email: string;
  phone?: string;
  cover_letter?: string;
  resume_url?: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected';
  applied_at: string;
  job_title?: string;
  company?: string;
}

export interface JobFilters {
  search: string;
  category: string;
  type: string;
  location: string;
  page: number;
  limit: number;
}

export interface JobsResponse {
  jobs: Job[];
  total: number;
  page: number;
  limit: number;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApplicationForm {
  job_id: number;
  full_name: string;
  email: string;
  phone: string;
  cover_letter: string;
  resume_url: string;
}
