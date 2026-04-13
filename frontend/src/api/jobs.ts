import api from './client';
import type { JobFilters, JobsResponse, Job, ApplicationForm } from '../types';

export const fetchJobs = (filters: Partial<JobFilters>): Promise<{ data: JobsResponse }> =>
  api.get('/jobs', { params: filters });

export const fetchJobById = (id: number): Promise<{ data: Job }> =>
  api.get(`/jobs/${id}`);

export const fetchCategories = (): Promise<{ data: string[] }> =>
  api.get('/jobs/categories');

export const submitApplication = (data: ApplicationForm) =>
  api.post('/applications', data);

export const submitContact = (data: { name: string; email: string; subject: string; message: string }) =>
  api.post('/contact', data);

export const loginAdmin = (data: { email: string; password: string }) =>
  api.post('/auth/login', data);
