import { useNavigate } from 'react-router-dom';
import type { Job } from '../types';

const typeColors: Record<string, string> = {
  'Full-time': 'badge-blue',
  'Part-time': 'badge-yellow',
  'Contract': 'badge-purple',
  'Remote': 'badge-green',
  'Internship': 'badge-gray',
};

const JobCard = ({ job }: { job: Job }) => {
  const navigate = useNavigate();
  const salary = job.salary_min && job.salary_max
    ? `$${(job.salary_min / 1000).toFixed(0)}k – $${(job.salary_max / 1000).toFixed(0)}k`
    : 'Salary not listed';

  return (
    <div className="card job-card" onClick={() => navigate(`/jobs/${job.id}`)}>
      <div className="job-card-header">
        <div>
          <div className="job-card-title">{job.title}</div>
          <div className="job-card-company">{job.company}</div>
        </div>
        <span className={`badge ${typeColors[job.type] || 'badge-gray'}`}>{job.type}</span>
      </div>
      <div className="job-card-meta">
        <span className="badge badge-gray">📍 {job.location}</span>
        <span className="badge badge-gray">🏷 {job.category}</span>
      </div>
      <div className="job-card-footer">
        <span className="job-card-salary">{salary}</span>
        <span className="job-card-date">{new Date(job.created_at).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default JobCard;
