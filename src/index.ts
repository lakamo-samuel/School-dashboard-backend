import 'dotenv/config';
import express from 'express';
import { db, pool } from './db.js';
import { demoUsers } from './schema.js';
import { eq } from 'drizzle-orm';

const app = express();
const port = 8000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Classroom API!' });
});

// Optional: CRUD routes can be added here or in separate files
app.get('/users', async (req, res) => {
  try {
    const users = await db.select().from(demoUsers);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

process.on('SIGTERM', async () => {
  if (pool) {
    await pool.end();
    console.log('Database pool closed.');
  }
  process.exit(0);
});
