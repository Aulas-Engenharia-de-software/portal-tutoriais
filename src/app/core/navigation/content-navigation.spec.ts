import { describe, expect, it } from 'vitest';
import { CONTENT_INDEX } from '../content/generated-content-index';
import { getContentNavigation } from './content-navigation';

describe('getContentNavigation', () => {
  it('includes future assignments and standalone activities without duplicating their steps', () => {
    const base = CONTENT_INDEX[0];
    const sections = getContentNavigation(
      [
        { ...base, slug: 'step-2', sequence: 'new-work', sequenceTitle: 'Novo trabalho', step: 2 },
        { ...base, slug: 'step-1', sequence: 'new-work', sequenceTitle: 'Novo trabalho', step: 1 },
        { ...base, slug: 'exercise', title: 'Exercício', type: 'atividade', sequence: undefined },
        { ...base, slug: 'unrelated', discipline: 'Outra disciplina' },
      ],
      base.discipline,
    );
    expect(sections[1].items.map((item) => item.id)).toEqual(['new-work', 'exercise']);
    expect(sections[1].items[0].queryParams?.['sequencia']).toBe('new-work');
    expect(sections[1].items[1].route).toEqual(['/tutoriais', 'exercise']);
    expect(sections[2].items).toEqual([]);
  });

  it('orders material links by catalog order without mutating the source', () => {
    const base = CONTENT_INDEX.find((entry) => entry.resourceType === 'slides')!;
    const entries = [
      { ...base, slug: 'lesson-2', type: 'material' as const, order: 20, sequence: undefined },
      { ...base, slug: 'lesson-1', type: 'material' as const, order: 10, sequence: undefined },
    ];
    const sections = getContentNavigation(entries, base.discipline);
    expect(sections[0].items.map((item) => item.id)).toEqual(['lesson-1', 'lesson-2']);
    expect(entries[0].slug).toBe('lesson-2');
  });
});
