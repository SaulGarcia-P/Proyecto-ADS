import test from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_PREGUNTAS } from '../src/domain/quizData.js';
import { construirPerfilDesdeRespuestas } from '../src/domain/seedMapper.js';
import {
  crearMensajeFalloAPI,
  crearMensajePreguntaFaltante,
} from '../src/domain/errorHandler.js';
import {
  generarPlaylistDesdeSemillaLocal,
  obtenerMuestraInicial,
  recomendarCancionLocal,
} from '../src/services/mockCatalog.js';
import {
  flexionarMood,
  inferirGeneroPorNombre,
  textoPorGenero,
} from '../src/utils/genderHelper.js';

test('RF-01: El cuestionario contiene las 5 preguntas oficiales con letras válidas', () => {
  assert.equal(QUIZ_PREGUNTAS.length, 5);
  assert.equal(QUIZ_PREGUNTAS[0].opciones.length, 4);
  assert.equal(QUIZ_PREGUNTAS[1].opciones.length, 7);
});

test('RN102: GestorErrores reporta claramente las preguntas faltantes', () => {
  const msg1 = crearMensajePreguntaFaltante([4]);
  assert.match(msg1, /pregunta 4/i);

  const msgMulti = crearMensajePreguntaFaltante([2, 5]);
  assert.match(msgMulti, /2, 5/);
});

test('RN109 y RN103: La tabla de conversión genera PerfilMusical y 1 canción principal atribuida (RFX-01)', () => {
  const perfil = construirPerfilDesdeRespuestas({
    1: 'B',
    2: 'C',
    3: 'C',
    4: 'E',
    5: 'B',
  });

  assert.equal(perfil.moodLabel, 'Festiva');
  assert.equal(perfil.eraRange, '1980-1989');
  assert.ok(perfil.novelFact > 0.8);
  assert.equal(perfil.etiquetas.length, 5);

  const cancion = recomendarCancionLocal(perfil);
  assert.ok(cancion.trackId);
  assert.ok(cancion.titulo);
  assert.ok(cancion.artista);
  assert.ok(cancion.provOrig);
});

test('RN104 y RN107: La playlist derivada usa la canción principal como semilla y valida >= 5 pistas', () => {
  const muestra = obtenerMuestraInicial();
  assert.equal(muestra.cancion.titulo, 'Dusk');

  const playlistValida = generarPlaylistDesdeSemillaLocal(muestra.cancion.trackId);
  assert.equal(playlistValida.semillaTrackId, muestra.cancion.trackId);
  assert.ok(playlistValida.canciones.length >= 5);

  const playlistInsuficiente = generarPlaylistDesdeSemillaLocal(muestra.cancion.trackId, {
    forzarMenosDeCinco: true,
  });
  assert.ok(playlistInsuficiente.canciones.length < 5);
});

test('RN108: GestorErrores genera mensaje y soporte ante timeouts e insuficiencia de pistas', () => {
  const msgTimeout = crearMensajeFalloAPI({ code: 'TIMEOUT' });
  assert.match(msgTimeout, /3 segundos/i);

  const msgInsuf = crearMensajeFalloAPI({ code: 'INSUFFICIENT_TRACKS' });
  assert.match(msgInsuf, /menos de 5 canciones/i);
});

test('Inferencia automática de género gramatical y flexión de mood en español', () => {
  assert.equal(inferirGeneroPorNombre('Minerva'), 'F');
  assert.equal(inferirGeneroPorNombre('Iokebed'), 'F');
  assert.equal(inferirGeneroPorNombre('Saul'), 'M');
  assert.equal(inferirGeneroPorNombre('Saúl García'), 'M');
  assert.equal(inferirGeneroPorNombre('José Antonio'), 'M');

  assert.equal(flexionarMood('Tranquila', 'M'), 'Tranquilo');
  assert.equal(flexionarMood('Tranquila', 'F'), 'Tranquila');
  assert.equal(flexionarMood('Melancólica', 'M'), 'Melancólico');
  assert.equal(flexionarMood('Festiva', 'M'), 'Festivo');
  assert.equal(flexionarMood('Rebelde', 'M'), 'Rebelde');
  assert.equal(textoPorGenero('M', 'Bienvenida', 'Bienvenido'), 'Bienvenido');
});
