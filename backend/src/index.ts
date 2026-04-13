import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import createTables from './db/schema';
import jobsRouter from './routes/jobs';
import applicationsRouter from './routes/applications';
import contactRouter from './routes/contact';
import authRouter from './routes/auth';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.use('/api/jobs', jobsRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/contact', contactRouter);
app.use('/api/auth', authRouter);

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

const start = async () => {
  await createTables();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

start();
