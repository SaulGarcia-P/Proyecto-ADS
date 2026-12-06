// backend/src/routes/apiRoutes.js
import { Router } from 'express';
import {
  generarRecomendacion,
  expandirPlaylist,
  consultarHistorial,
  generarPlaylistHistorica
} from '../controllers/findmusController.js';

const router = Router();

router.post('/recomendaciones', generarRecomendacion);
router.post('/playlists/expandir', expandirPlaylist);
router.get('/historial', consultarHistorial);
router.post('/playlists/historica', generarPlaylistHistorica);

export default router;