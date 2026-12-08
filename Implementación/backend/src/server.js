import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { conectarDB } from './config/db.js';
import apiRoutes from './routes/apiRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || '*' }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, servicio: 'FindMus API', timestamp: new Date().toISOString() });
});

app.use('/api', apiRoutes);

conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Servidor FindMus corriendo en http://localhost:${PORT}`);
  });
});