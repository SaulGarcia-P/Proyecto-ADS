/**
 * Utilidad de inferencia gramatical de género a partir del nombre del usuario
 * y flexión automática de estados de ánimo y saludos en español.
 */

const NOMBRES_MASCULINOS = new Set([
  'saul', 'jose', 'antonio', 'josue', 'jesus', 'luis', 'carlos', 'miguel', 'angel',
  'diego', 'alejandro', 'fernando', 'daniel', 'david', 'jorge', 'juan', 'pedro',
  'pablo', 'gabriel', 'rafael', 'andres', 'mateo', 'santiago', 'sebastian', 'nicolas',
  'emiliano', 'rodrigo', 'eduardo', 'ricardo', 'ivan', 'omar', 'oscar', 'hector',
  'victor', 'manuel', 'francisco', 'javier', 'alberto', 'arturo', 'raul', 'isaac',
  'luca', 'lucas', 'noah', 'noa', 'elias', 'matias', 'tomas', 'joshua', 'borja',
  'bautista', 'ezra', 'misha', 'alan', 'axel', 'brayan', 'kevin', 'brandon', 'erick',
  'eric', 'christian', 'cristian', 'alexis', 'adrian', 'fabian', 'julian', 'martin',
  'marcos', 'marco', 'mario', 'sergio', 'hugo', 'enrique', 'esteban', 'felipe',
  'gerardo', 'gonzalo', 'guillermo', 'gustavo', 'ignacio', 'jaime', 'joaquin', 'leo',
  'leonardo', 'lorenzo', 'mauricio', 'maximiliano', 'osvaldo', 'patricio', 'ramon',
  'roberto', 'ruben', 'salvador', 'samuel', 'tadeo', 'ulises', 'valentin', 'yahir',
  'jair', 'cesar', 'edgar', 'efrain', 'ernesto', 'eugenio', 'federico', 'felix',
  'gilberto', 'humberto', 'israel', 'jonathan', 'julio', 'moises', 'nestor', 'octavio',
  'orlando', 'ramiro', 'rene', 'rodolfo', 'rolando', 'roman', 'simon', 'vicente',
  'benjamin', 'bruno', 'dante', 'dylan', 'emilio', 'gael', 'ian', 'iker', 'liam',
  'thiago', 'alex', 'ariel', 'israel',
]);

const NOMBRES_FEMENINOS = new Set([
  'minerva', 'iokebed', 'ana', 'maria', 'sofia', 'laura', 'paula', 'valeria', 'camila',
  'lucia', 'elena', 'carmen', 'irene', 'beatriz', 'raquel', 'abigail', 'ruth', 'esther',
  'noemi', 'ingrid', 'astrid', 'lizbeth', 'marisol', 'maribel', 'jessica', 'yessica',
  'montserrat', 'guadalupe', 'araceli', 'nayeli', 'citlali', 'xochitl', 'karen', 'itzel',
  'belen', 'rocio', 'pilar', 'luz', 'sol', 'flor', 'natalia', 'daniela', 'fernanda',
  'gabriela', 'alejandra', 'andrea', 'mariana', 'karla', 'carla', 'brenda', 'diana',
  'claudia', 'patricia', 'veronica', 'adriana', 'monica', 'rosa', 'julia', 'sara',
  'clara', 'alba', 'ines', 'miriam', 'rebeca', 'michelle', 'nicole', 'ashley',
  'stephanie', 'kimberly', 'wendy', 'jenny', 'nancy', 'lucero', 'alondra', 'dulce',
  'estefania', 'paulina', 'regina', 'renata', 'valentina', 'victoria', 'ximena',
  'jimena', 'zoe', 'chloe', 'emily', 'isabel', 'isabella', 'abril', 'aileen', 'alicia',
  'alma', 'amanda', 'america', 'angela', 'angelica', 'ariadna', 'aurora', 'berenice',
  'bianca', 'blanca', 'carolina', 'cecilia', 'celeste', 'cynthia', 'denisse', 'elizabeth',
  'esmeralda', 'eva', 'fatima', 'frida', 'gema', 'gloria', 'graciela', 'hilda', 'ilse',
  'ivonne', 'jazmin', 'johana', 'katherine', 'leslie', 'leticia', 'liliana', 'lorena',
  'lourdes', 'magdalena', 'marcela', 'margarita', 'martha', 'marta', 'mayra', 'melanie',
  'melissa', 'mireya', 'nadia', 'nora', 'olga', 'pamela', 'perla', 'priscila', 'reina',
  'romina', 'rosario', 'roxana', 'salma', 'samanta', 'samantha', 'sandra', 'selena',
  'silvia', 'sonia', 'susana', 'tania', 'tatiana', 'teresa', 'vanessa', 'virginia',
  'viviana', 'yajaira', 'yamilet', 'yazmin', 'yolanda', 'yuliana',
]);

const MOOD_INFLECTIONS = {
  tranquila: { F: 'Tranquila', M: 'Tranquilo' },
  tranquilo: { F: 'Tranquila', M: 'Tranquilo' },
  rebelde: { F: 'Rebelde', M: 'Rebelde' },
  sofisticada: { F: 'Sofisticada', M: 'Sofisticado' },
  sofisticado: { F: 'Sofisticada', M: 'Sofisticado' },
  festiva: { F: 'Festiva', M: 'Festivo' },
  festivo: { F: 'Festiva', M: 'Festivo' },
  melancolica: { F: 'Melancólica', M: 'Melancólico' },
  melancolico: { F: 'Melancólica', M: 'Melancólico' },
  visionaria: { F: 'Visionaria', M: 'Visionario' },
  visionario: { F: 'Visionaria', M: 'Visionario' },
};

export function normalizarSinAcentos(valor = '') {
  return String(valor)
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Infiere 'M' (masculino) o 'F' (femenino) a partir del primer nombre.
 */
export function inferirGeneroPorNombre(nombreCompleto, preferenciaManual = 'auto') {
  if (preferenciaManual === 'M' || preferenciaManual === 'F') {
    return preferenciaManual;
  }

  const limpio = normalizarSinAcentos(nombreCompleto);
  const primerToken = limpio.split(/\s+/)[0]?.replace(/[^a-z]/g, '') || '';

  if (!primerToken) return 'M';
  if (NOMBRES_MASCULINOS.has(primerToken)) return 'M';
  if (NOMBRES_FEMENINOS.has(primerToken)) return 'F';

  // Reglas morfológicas para nombres no listados explícitamente
  if (/(a|ie|yn|eth|ith|lyn)$/.test(primerToken)) {
    return 'F';
  }
  if (/(o|or|os|us|el|ul|an|en|in|on|es|is|er|ar|z)$/.test(primerToken)) {
    return 'M';
  }

  return 'M';
}

export function flexionarMood(moodLabel = 'Tranquila', genero = 'F') {
  const key = normalizarSinAcentos(moodLabel);
  const entry = MOOD_INFLECTIONS[key];
  if (entry) {
    return genero === 'M' ? entry.M : entry.F;
  }
  return moodLabel;
}

export function textoPorGenero(genero, femenino, masculino) {
  return genero === 'M' ? masculino : femenino;
}
