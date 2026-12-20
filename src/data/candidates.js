const API_URL = 'https://vdvoem-api-vasa2025.msk1.amvera.tech';

// ---------------------------------------------------------
// Загрузка
// ---------------------------------------------------------
export async function fetchCandidates() {
  try {
    const res = await fetch(`${API_URL}/applications`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : (data.candidates || []);
    return list.map(mapApplication);
  } catch (e) {
    console.error('[candidates] ошибка загрузки:', e);
    return [];
  }
}

function mapApplication(a) {
  return {
    id: a.id || a.user_id || null,
    vk_id: a.vk_user_id || null,
    name: a.name || 'Участник',
    age: a.age || '',
    city: a.city || '',
    photo: null,
    answers: a.answers || {},
    createdAt: a.timestamp || a.createdAt || '',
  };
}

// ---------------------------------------------------------
// Совместимость
// ---------------------------------------------------------
const WEIGHTS = {
  goal_1: 3,
  value_1: 3,
  life_1: 2,
  emo_1: 2,
  comm_1: 2,
  hobby_1: 1,
};

// Достаём «чистый» ответ: если это объект {question, answer, index}, берём .answer
function rawAnswer(answersObj, key) {
  const entry = answersObj && answersObj[key];
  if (!entry) return null;
  if (typeof entry === 'object') return entry.answer ?? null;
  return entry;
}

function similar(a, b) {
  const words = (s) =>
    String(s).toLowerCase().split(/[^а-яёa-z0-9]+/).filter((w) => w.length > 2);
  const wa = words(a), wb = words(b);
  return wa.some((w) => wb.includes(w));
}

export function calcCompatibility(a, b) {
  const aa = a.answers || {};
  const ab = b.answers || {};

  let score = 0;
  let maxScore = 0;

  for (const key of Object.keys(WEIGHTS)) {
    const av = rawAnswer(aa, key);
    const bv = rawAnswer(ab, key);
    if (av === null || bv === null) continue; // нет ответа — пропускаем вопрос

    maxScore += WEIGHTS[key];

    if (av === bv) {
      score += WEIGHTS[key]; // полное совпадение
    } else if (typeof av === 'number' && typeof bv === 'number') {
      if (Math.abs(av - bv) <= 2) score += WEIGHTS[key] * 0.5; // шкалы близки
    } else if (similar(av, bv)) {
      score += WEIGHTS[key] * 0.5; // есть общее ключевое слово
    }
  }

  if (maxScore === 0) return null; // сравнивать не по чему
  return Math.round((score / maxScore) * 100);
}

// ---------------------------------------------------------
// Вспомогательное
// ---------------------------------------------------------
export function getCandidateById(list, id) {
  return list.find((c) => c.id === id) || null;
}
