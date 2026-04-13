import { Request, Response } from 'express';
import pool from '../db/pool';

export const submitContact = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, subject, message } = req.body;
    await pool.query(
      'INSERT INTO contacts (name,email,subject,message) VALUES ($1,$2,$3,$4)',
      [name, email, subject, message]
    );
    res.status(201).json({ message: 'Message sent successfully' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getContacts = async (_req: Request, res: Response): Promise<void> => {
  try {
    const { rows } = await pool.query('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json(rows);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
