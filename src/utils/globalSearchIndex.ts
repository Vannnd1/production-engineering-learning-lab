import { getLevelById } from '../data/learningPath';
import { getLessonRoute, LESSONS } from '../data/lessons';
import { PRACTICE_ITEMS } from '../data/practiceCatalog';
import { REFERENCE_SOURCES } from '../data/references';
import type { FlashcardItem } from '../data/flashcards';
import type { PocketFormula } from '../data/pocketGuide';

export type SearchCategory =
  | 'Lessons'
  | 'Flashcards'
  | 'Pocket Guide'
  | 'Practice Lab'
  | 'References';

export interface GlobalSearchItem {
  id: string;
  category: SearchCategory;
  title: string;
  subtitle: string;
  route: string;
  keywords: string;
}

export function buildBaseSearchIndex(): GlobalSearchItem[] {
  const lessonItems: GlobalSearchItem[] = LESSONS.map((lesson) => {
    const lvl = getLevelById(lesson.levelId);
    return {
      id: `lesson-${lesson.id}`,
      category: 'Lessons',
      title: `${lesson.code} · ${lesson.title}`,
      subtitle: lvl ? `Level ${lvl.number} · ${lesson.summary}` : lesson.summary,
      route: getLessonRoute(lesson.id),
      keywords: [lesson.code, lesson.title, lesson.summary, ...(lesson.keyConcepts ?? [])].join(' '),
    };
  });

  const practiceItems: GlobalSearchItem[] = PRACTICE_ITEMS.map((item) => ({
    id: `practice-${item.id}`,
    category: 'Practice Lab',
    title: item.title,
    subtitle: `${item.code} · ${item.description}`,
    route: item.route,
    keywords: `${item.code} ${item.title} ${item.description} ${item.group}`,
  }));

  const referenceItems: GlobalSearchItem[] = REFERENCE_SOURCES.map((ref) => ({
    id: `ref-${ref.id}`,
    category: 'References',
    title: ref.title,
    subtitle: `${ref.publisher} · ${ref.category}`,
    route: '/references',
    keywords: `${ref.title} ${ref.publisher} ${ref.author ?? ''} ${ref.description}`,
  }));

  return [...lessonItems, ...practiceItems, ...referenceItems];
}

export function buildExtendedSearchItems(
  flashcards: FlashcardItem[],
  productionKpis: PocketFormula[],
  maintenanceKpis: PocketFormula[],
): GlobalSearchItem[] {
  const cardItems: GlobalSearchItem[] = flashcards.map((fc) => ({
    id: `fc-${fc.id}`,
    category: 'Flashcards',
    title: fc.term,
    subtitle: `${fc.categoryLabel} · ${fc.definition}`,
    route: '/flashcards',
    keywords: `${fc.term} ${fc.categoryLabel} ${fc.definition} ${fc.example}`,
  }));

  const formulaItems: GlobalSearchItem[] = [
    ...productionKpis.map((f) => ({
      id: `pg-${f.id}`,
      category: 'Pocket Guide' as const,
      title: f.name,
      subtitle: f.formula,
      route: '/pocket-guide#sec-B',
      keywords: `${f.name} ${f.formula} ${f.example} kpi produksi`,
    })),
    ...maintenanceKpis.map((f) => ({
      id: `pg-${f.id}`,
      category: 'Pocket Guide' as const,
      title: f.name,
      subtitle: f.formula,
      route: '/pocket-guide#sec-C',
      keywords: `${f.name} ${f.formula} ${f.example} kpi maintenance`,
    })),
  ];

  return [...cardItems, ...formulaItems];
}

export function filterSearchItems(
  items: GlobalSearchItem[],
  query: string,
  limit = 24,
): GlobalSearchItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return items.slice(0, limit);
  const terms = q.split(/\s+/).filter(Boolean);
  return items
    .filter((item) => {
      const hay = `${item.title} ${item.subtitle} ${item.category} ${item.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    })
    .slice(0, limit);
}
