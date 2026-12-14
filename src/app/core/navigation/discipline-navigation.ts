export interface DisciplineNavigation {
  readonly id: 'arquitetura-software' | 'git-github';
  readonly title: string;
  readonly icon: string;
  readonly navigationMode?: 'categories' | 'topics';
}

export const DISCIPLINE_NAVIGATION: readonly DisciplineNavigation[] = [
  { id: 'arquitetura-software', title: 'Arquitetura de Software', icon: 'fas fa-cubes' },
  { id: 'git-github', title: 'Git e GitHub', icon: 'fab fa-github', navigationMode: 'topics' },
];
