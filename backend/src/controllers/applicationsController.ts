import { Request, Response } from 'express';
import pool from '../db/pool';

export const applyForJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const { job_id, full_name, email, phone, cover_letter, resume_url } = req.body;
    const jobCheck = await pool.query('SELECT id FROM jobs WHERE id = $1 AND is_active = true', [job_id]);
    if (!jobCheck.rows[0]) { res.status(404).json({ message: 'Job not found' }); return; }

    const duplicate = await pool.query('SELECT id FROM applications WHERE job_id=$1 AND email=$2', [job_id, email]);
    if (duplicate.rows[0]) { res.status(400).json({ message: 'You have already applied for this job' }); return; }

    const { rows } = await pool.query(
      `INSERT INTO applications (job_id,full_name,email,phone,cover_letter,resume_url)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [job_id, full_name, email, phone, cover_letter, resume_url]
    );
    res.status(201).json({ message: 'Application submitted successfully', application: rows[0] });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getApplications = async (req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query(
      `SELECT a.*, j.title as job_title, j.company FROM applications a
       JOIN jobs j ON a.job_id = j.id ORDER BY a.applied_at DESC`
    );
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateApplicationStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.body;
    const { rows } = await pool.query(
      'UPDATE applications SET status=$1 WHERE id=$2 RETURNING *',
      [status, req.params.id]
    );
    if (!rows[0]) { res.status(404).json({ message: 'Application not found' }); return; }
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
