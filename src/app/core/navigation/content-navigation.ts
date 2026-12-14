import { ContentEntry } from '../content/content.models';
import { getContentSequences } from '../content/content-sequences';
import { getStudyMaterials } from '../content/study-materials';

export interface ContentNavigationItem {
  id: string;
  title: string;
  route: string[];
  queryParams?: Record<string, string>;
}

export interface ContentNavigationSection {
  id: 'atividades' | 'materiais' | 'tutoriais';
  title: string;
  icon: string;
  items: ContentNavigationItem[];
}

export function getContentNavigation(
  entries: readonly ContentEntry[],
  discipline: string,
): ContentNavigationSection[] {
  const content = entries
    .filter((entry) => entry.discipline === discipline)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'pt-BR'));
  const link = (entry: ContentEntry): ContentNavigationItem => ({
    id: entry.slug,
    title: entry.title,
    route: [entry.type === 'material' ? '/materiais' : '/tutoriais', entry.slug],
  });

  return [
    {
      id: 'materiais',
      title: 'Materiais',
      icon: 'fas fa-folder-open',
      items: getStudyMaterials(content).map(link),
    },
    {
      id: 'atividades',
      title: 'Atividades',
      icon: 'fas fa-pen-to-square',
      items: [
        ...getContentSequences(content).map((sequence) => ({
          id: sequence.id,
          title: sequence.title,
          route: ['/tutoriais'],
          queryParams: { disciplina: discipline, sequencia: sequence.id },
        })),
        ...content.filter((entry) => entry.type === 'atividade' && !entry.sequence).map(link),
      ],
    },
    {
      id: 'tutoriais',
      title: 'Tutoriais',
      icon: 'fas fa-book-open',
      items: content.filter((entry) => entry.type === 'tutorial' && !entry.sequence).map(link),
    },
  ];
}
