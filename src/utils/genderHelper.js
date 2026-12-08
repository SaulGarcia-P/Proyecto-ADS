/**
 * Utilidades de formato masculino fijo para la sesión única de Invitado en FindMus.
 */

const MOOD_MASCULINO = {
  tranquila: 'Tranquilo',
  tranquilo: 'Tranquilo',
  rebelde: 'Rebelde',
  sofisticada: 'Sofisticado',
  sofisticado: 'Sofisticado',
  festiva: 'Festivo',
  festivo: 'Festivo',
  melancolica: 'Melancólico',
  melancolico: 'Melancólico',
  visionaria: 'Visionario',
  visionario: 'Visionario',
};

export function normalizarSinAcentos(valor = '') {
  return String(valor)
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Normaliza cualquier estado de ánimo recibido (p. ej. desde el backend) al género masculino.
 */
export function normalizarMoodMasculino(moodLabel = 'Tranquilo') {
  const key = normalizarSinAcentos(moodLabel);
  return MOOD_MASCULINO[key] || moodLabel || 'Tranquilo';
}
