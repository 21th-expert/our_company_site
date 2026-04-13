import { Request, Response } from 'express';
import pool from '../db/pool';

export const getJobs = async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, category, type, location, page = 1, limit = 10 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    const conditions: string[] = ['is_active = true'];
    const params: (string | number)[] = [];
    let i = 1;

    if (search) {
      conditions.push(`(title ILIKE $${i} OR company ILIKE $${i} OR description ILIKE $${i})`);
      params.push(`%${search}%`);
      i++;
    }
    if (category) { conditions.push(`category = $${i++}`); params.push(category as string); }
    if (type) { conditions.push(`type = $${i++}`); params.push(type as string); }
    if (location) { conditions.push(`location ILIKE $${i++}`); params.push(`%${location}%`); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await pool.query(
      `SELECT * FROM jobs ${where} ORDER BY created_at DESC LIMIT $${i} OFFSET $${i + 1}`,
      [...params, Number(limit), offset]
    );
    const { rows: countRows } = await pool.query(`SELECT COUNT(*) FROM jobs ${where}`, params);

    res.json({ jobs: rows, total: Number(countRows[0].count), page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getJobById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query('SELECT * FROM jobs WHERE id = $1 AND is_active = true', [req.params.id]);
    if (!rows[0]) { res.status(404).json({ message: 'Job not found' }); return; }
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, company, location, type, category, salary_min, salary_max, description, requirements, benefits } = req.body;
    const { rows } = await pool.query(
      `INSERT INTO jobs (title,company,location,type,category,salary_min,salary_max,description,requirements,benefits)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [title, company, location, type, category, salary_min, salary_max, description, requirements, benefits]
    );
    res.status(201).json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateJob = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, company, location, type, category, salary_min, salary_max, description, requirements, benefits, is_active } = req.body;
    const { rows } = await pool.query(
      `UPDATE jobs SET title=$1,company=$2,location=$3,type=$4,category=$5,salary_min=$6,salary_max=$7,
       description=$8,requirements=$9,benefits=$10,is_active=$11,updated_at=NOW() WHERE id=$12 RETURNING *`,
      [title, company, location, type, category, salary_min, salary_max, description, requirements, benefits, is_active, req.params.id]
    );
    if (!rows[0]) { res.status(404).json({ message: 'Job not found' }); return; }
    res.json(rows[0]);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteJob = async (req: Request, res: Response): Promise<void> => {
  try {
    await pool.query('DELETE FROM jobs WHERE id = $1', [req.params.id]);
    res.json({ message: 'Job deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getCategories = async (_req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query('SELECT DISTINCT category FROM jobs WHERE is_active = true ORDER BY category');
    res.json(rows.map((r) => r.category));
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
