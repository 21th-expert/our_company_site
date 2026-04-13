import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../db/pool';

export const registerAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;
    const existing = await pool.query('SELECT id FROM admins WHERE email=$1', [email]);
    if (existing.rows[0]) { res.status(400).json({ message: 'Admin already exists' }); return; }
    const hashed = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      'INSERT INTO admins (name,email,password) VALUES ($1,$2,$3) RETURNING id,name,email',
      [name, email, hashed]
    );
    const token = jwt.sign({ id: rows[0].id }, process.env.JWT_SECRET as string, { expiresIn: '7d' });
    res.status(201).json({ token, admin: rows[0] });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const loginAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const { rows } = await pool.query('SELECT * FROM admins WHERE email=$1', [email]);
    if (!rows[0]) { res.status(400).json({ message: 'Invalid credentials' }); return; }
    const valid = await bcrypt.compare(password, rows[0].password);
    if (!valid) { res.status(400).json({ message: 'Invalid credentials' }); return; }
    const token = jwt.sign({ id: rows[0].id }, process.env.JWT_SECRET as string, { expiresIn: '7d' });
    res.json({ token, admin: { id: rows[0].id, name: rows[0].name, email: rows[0].email } });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
