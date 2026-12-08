import mongoose from 'mongoose';

const collectionName = process.env.DB_COLLECTION_HISTORIAL || 'recomendaciones';

const RegistroHistorialSchema = new mongoose.Schema(
  {
    visitanteId: { type: String, required: true, index: true },
    trackId: { type: String, required: true },
    titulo: { type: String, required: true },
    artista: { type: String, required: true },
    album: { type: String, default: 'Sencillo' },
    portadaUrl: { type: String, default: '' },
    uri: { type: String, default: '' },
    descMood: { type: String, default: '' },
    provOrig: { type: String, default: 'Last.fm' },
    fechaRecomendacion: { type: Date, default: Date.now }
  },
  { collection: collectionName }
);

export const RegistroHistorial = mongoose.model('RegistroHistorial', RegistroHistorialSchema);