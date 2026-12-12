import { Certification, Education, Experience } from '../types/resume';

const MONTH_MAP: Record<string, number> = {
  jan: 1,
  ene: 1,
  january: 1,
  enero: 1,
  feb: 2,
  february: 2,
  febrero: 2,
  mar: 3,
  march: 3,
  marzo: 3,
  apr: 4,
  abr: 4,
  april: 4,
  abril: 4,
  may: 5,
  mayo: 5,
  jun: 6,
  june: 6,
  junio: 6,
  jul: 7,
  july: 7,
  julio: 7,
  aug: 8,
  ago: 8,
  august: 8,
  agosto: 8,
  sep: 9,
  sept: 9,
  september: 9,
  septiembre: 9,
  oct: 10,
  october: 10,
  octubre: 10,
  nov: 11,
  november: 11,
  noviembre: 11,
  dec: 12,
  dic: 12,
  december: 12,
  diciembre: 12,
};

const EN_MONTH_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bEne\b/gi, 'Jan'],
  [/\bAbr\b/gi, 'Apr'],
  [/\bAgo\b/gi, 'Aug'],
  [/\bDic\b/gi, 'Dec'],
  [/\bPresente\b/gi, 'Present'],
];

const ES_MONTH_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bJan\b/gi, 'Ene'],
  [/\bApr\b/gi, 'Abr'],
  [/\bAug\b/gi, 'Ago'],
  [/\bDec\b/gi, 'Dic'],
  [/\bPresent\b/gi, 'Presente'],
];

export function localizeDateLabel(label: string, language?: 'es' | 'en'): string {
  if (!label || !language) return label;
  let normalized = label.trim();
  const rules = language === 'en' ? EN_MONTH_REPLACEMENTS : ES_MONTH_REPLACEMENTS;
  for (const [pattern, replacement] of rules) {
    normalized = normalized.replace(pattern, replacement);
  }
  return normalized;
}

/**
 * Converts a date string such as "Apr 2026", "Ago 2023", "2018 - 2022", or "Present"
 * into a comparable numeric score (YYYYMM) taking the latest date in any range.
 */
export function parseDateSortScore(raw?: string, isCurrent = false): number {
  if (isCurrent) return 999999;
  if (!raw) return 0;

  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return 0;
  if (
    trimmed.includes('present') ||
    trimmed.includes('actual') ||
    trimmed.includes('current') ||
    trimmed.includes('hoy')
  ) {
    return 999999;
  }

  // Extract all 4-digit years and take the latest one if it's a range (e.g. "2013 - 2018")
  const yearMatches = trimmed.match(/\b(19|20)\d{2}\b/g);
  const year = yearMatches ? Math.max(...yearMatches.map((y) => parseInt(y, 10))) : 0;
  if (!year) return 0;

  // Detect month token
  const tokens = trimmed.split(/[^a-záéíóúñ]+/).filter(Boolean);
  let month = 12; // Default to end of year if only year is specified
  for (const token of tokens) {
    if (MONTH_MAP[token] !== undefined) {
      month = MONTH_MAP[token];
      break;
    }
  }

  return year * 100 + month;
}

/**
 * Returns a new array of experiences ordered strictly in reverse chronological order
 * (most recent / current position first, oldest position last).
 */
export function sortExperiencesChronologically(
  experiences: Experience[] = [],
  language?: 'es' | 'en'
): Experience[] {
  return experiences
    .map((exp, index) => ({ exp, index }))
    .sort((a, b) => {
      if (a.exp.isCurrent !== b.exp.isCurrent) {
        return a.exp.isCurrent ? -1 : 1;
      }

      const endA = parseDateSortScore(a.exp.endDate, a.exp.isCurrent);
      const endB = parseDateSortScore(b.exp.endDate, b.exp.isCurrent);
      if (endB !== endA) return endB - endA;

      const startA = parseDateSortScore(a.exp.startDate, false);
      const startB = parseDateSortScore(b.exp.startDate, false);
      if (startB !== startA) return startB - startA;

      return a.index - b.index;
    })
    .map(({ exp }) =>
      language
        ? {
            ...exp,
            startDate: localizeDateLabel(exp.startDate, language),
            endDate: localizeDateLabel(exp.endDate, language),
          }
        : exp
    );
}

/**
 * Returns a new array of certifications sorted from newest to oldest.
 */
export function sortCertificationsChronologically(
  certifications: Certification[] = []
): Certification[] {
  return certifications
    .map((cert, index) => ({ cert, index }))
    .sort((a, b) => {
      const scoreA = parseDateSortScore(a.cert.year, false);
      const scoreB = parseDateSortScore(b.cert.year, false);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return a.index - b.index;
    })
    .map(({ cert }) => cert);
}

/**
 * Returns a new array of education items sorted from newest to oldest.
 */
export function sortEducationChronologically(
  education: Education[] = []
): Education[] {
  return education
    .map((edu, index) => ({ edu, index }))
    .sort((a, b) => {
      const scoreA = parseDateSortScore(a.edu.graduationYear, false);
      const scoreB = parseDateSortScore(b.edu.graduationYear, false);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return a.index - b.index;
    })
    .map(({ edu }) => edu);
}
