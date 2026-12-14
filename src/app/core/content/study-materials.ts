import { ContentEntry } from './content.models';

/** Publish classroom slides and native study guides; complementary references stay hidden. */
export function getStudyMaterials(entries: readonly ContentEntry[]): ContentEntry[] {
  return entries
    .filter(
      (entry) => entry.type === 'material' && ['slides', 'guia'].includes(entry.resourceType ?? ''),
    )
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'pt-BR'));
}
