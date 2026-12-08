import { Router } from 'express';
import {
  estadoServidor,
  obtenerCuestionario,
  generarRecomendacion,
  expandirPlaylist,
  consultarHistorial,
  generarPlaylistHistorica,
} from '../controllers/findmusController.js';

const router = Router();

router.get('/health', estadoServidor);
router.get('/cuestionario', obtenerCuestionario);
router.post('/recomendaciones', generarRecomendacion);
router.post('/playlists/expandir', expandirPlaylist);
router.get('/historial', consultarHistorial);
router.post('/playlists/historica', generarPlaylistHistorica);

export default router;