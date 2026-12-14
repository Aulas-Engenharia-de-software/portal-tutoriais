import { DOCUMENT } from '@angular/common';
import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  EventEmitter,
  Inject,
  Output,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  DISCIPLINE_NAVIGATION,
  DisciplineNavigation,
} from '../../core/navigation/discipline-navigation';
import { ProfessorBadgeComponent } from '../../shared/components/professor-badge/professor-badge.component';
import { CONTENT_INDEX } from '../../core/content/generated-content-index';
import { getContentNavigation } from '../../core/navigation/content-navigation';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, ProfessorBadgeComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  host: {
    '[class.icon-rail]': 'usesIconRail()',
    '[class.rail-expanded]': 'isRailExpanded()',
    '(mouseenter)': 'pointerInside.set(true)',
    '(mouseleave)': 'pointerInside.set(false)',
    '(pointerdown)': 'keyboardFocusInside.set(false)',
    '(focusin)': 'onFocusIn($event)',
    '(focusout)': 'onFocusOut($event)',
  },
})
export class SidebarComponent {
  @Output() readonly navigation = new EventEmitter<void>();

  readonly usesIconRail = signal(false);
  readonly pointerInside = signal(false);
  readonly keyboardFocusInside = signal(false);
  readonly isRailExpanded = computed(
    () => !this.usesIconRail() || this.pointerInside() || this.keyboardFocusInside(),
  );

  constructor(
    @Inject(DOCUMENT) document: Document,
    destroyRef: DestroyRef,
    private readonly host: ElementRef<HTMLElement>,
  ) {
    const media = document.defaultView?.matchMedia?.(
      '(min-width: 768px) and (hover: hover) and (pointer: fine)',
    );
    if (media) {
      const update = () => this.usesIconRail.set(media.matches);
      update();
      media.addEventListener('change', update);
      destroyRef.onDestroy(() => media.removeEventListener('change', update));
    }
  }

  onFocusIn(event: FocusEvent): void {
    this.keyboardFocusInside.set((event.target as HTMLElement).matches(':focus-visible'));
  }

  onFocusOut(event: FocusEvent): void {
    if (!this.host.nativeElement.contains(event.relatedTarget as Node | null)) {
      this.keyboardFocusInside.set(false);
    }
  }

  readonly disciplines = DISCIPLINE_NAVIGATION.map((discipline) => {
    const sections = getContentNavigation(CONTENT_INDEX, discipline.title);
    return {
      ...discipline,
      sections,
      topics: sections.find((section) => section.id === 'materiais')?.items ?? [],
    };
  });
  private readonly expandedSections = new Set<string>();
  private readonly expandedDisciplines = new Set<DisciplineNavigation['id']>();

  isOpen(disciplineId: DisciplineNavigation['id']): boolean {
    return this.expandedDisciplines.has(disciplineId);
  }

  toggleDiscipline(disciplineId: DisciplineNavigation['id']): void {
    if (this.expandedDisciplines.has(disciplineId)) this.expandedDisciplines.delete(disciplineId);
    else this.expandedDisciplines.add(disciplineId);
  }

  isSectionOpen(sectionId: string): boolean {
    return this.expandedSections.has(sectionId);
  }

  toggleSection(sectionId: string): void {
    if (this.expandedSections.has(sectionId)) this.expandedSections.delete(sectionId);
    else this.expandedSections.add(sectionId);
  }
}
