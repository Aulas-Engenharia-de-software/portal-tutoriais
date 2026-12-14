import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DashboardsComponent } from './dashboards.component';

describe('DashboardsComponent', () => {
  let fixture: ComponentFixture<DashboardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardsComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(DashboardsComponent);
    await fixture.whenStable();
  });

  it('presents the discipline and explains the available study resources', () => {
    const root: HTMLElement = fixture.nativeElement;
    expect(root.querySelector('h1')?.textContent).toBe('Arquitetura de Software');
    expect(root.querySelectorAll('.portal-guide li')).toHaveLength(3);
    for (const removed of [
      'Suas aulas',
      'Mineração de Dados',
      'LLM Projects',
      'Serverless',
      'Well-Architected',
    ]) {
      expect(root.textContent).not.toContain(removed);
    }
    expect(root.querySelector('.section-heading > a')?.getAttribute('href')).toBe('/materiais');
  });

  it('renders all six lessons in order with study and original slide links', () => {
    const cards: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.lesson-card'));
    expect(cards).toHaveLength(6);
    cards.forEach((card, index) => {
      const entry = fixture.componentInstance.materials[index];
      expect(card.querySelector('h3')?.textContent).toContain(`Aula 0${index + 1}`);
      expect(card.querySelector('.study-link')?.getAttribute('href')).toBe(
        `/materiais/${entry.slug}`,
      );
      expect(card.querySelector('.slides-link')?.getAttribute('href')).toBe(entry.externalUrl);
      expect(card.querySelector('.slides-link')?.getAttribute('rel')).toBe('noopener noreferrer');
      expect(card.querySelector('.slides-link')?.getAttribute('target')).toBe('_blank');
    });
  });
});
