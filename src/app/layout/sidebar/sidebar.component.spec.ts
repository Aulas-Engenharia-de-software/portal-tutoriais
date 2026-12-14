import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SidebarComponent } from './sidebar.component';
import { CONTENT_INDEX } from '../../core/content/generated-content-index';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;
  const section = (id: string): HTMLElement =>
    fixture.nativeElement.querySelector(`[data-section="${id}"]`);
  const toggle = async (id: string) => {
    section(id).querySelector<HTMLButtonElement>('button')!.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('shows the two disciplines with independently collapsed categories', () => {
    expect(component.disciplines.map((item) => item.title)).toEqual([
      'Arquitetura de Software',
      'Git e GitHub',
    ]);
    expect(fixture.nativeElement.querySelectorAll('.discipline-item')).toHaveLength(2);
    expect(component.isOpen('arquitetura-software')).toBe(false);
    expect(
      fixture.nativeElement.querySelector('#arquitetura-software-menu').classList.contains('open'),
    ).toBe(false);
    expect(
      [...fixture.nativeElement.querySelectorAll('#arquitetura-software-menu .section-toggle')].map(
        (button: Element) => button.textContent?.trim(),
      ),
    ).toEqual(['Materiais', 'Atividades', 'Tutoriais']);
    for (const id of ['atividades', 'materiais', 'tutoriais']) {
      const button = section(id).querySelector('button')!;
      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(section(id).querySelector('.submenu-panel')!.classList.contains('open')).toBe(false);
      expect(section(id).querySelector('.submenu-panel')!.id).toBe(
        button.getAttribute('aria-controls'),
      );
    }
  });

  it('opens the two Git topics directly without empty category submenus', async () => {
    expect(component.isOpen('git-github')).toBe(false);
    fixture.nativeElement.querySelector('[aria-controls="git-github-menu"]').click();
    await fixture.whenStable();
    expect(component.isOpen('git-github')).toBe(true);
    expect(component.isSectionOpen('arquitetura-software-materiais')).toBe(false);
    const menu = fixture.nativeElement.querySelector('#git-github-menu');
    expect(menu.querySelectorAll('.section-toggle')).toHaveLength(0);
    const links = menu.querySelectorAll('a');
    expect([...links].map((link) => link.getAttribute('href'))).toEqual([
      '/materiais/git-conceitos',
      '/materiais/git-uso-pratico',
    ]);
    expect(menu.textContent).not.toContain('Atividades');
    expect(menu.textContent).not.toContain('Tutoriais');
    let navigationCount = 0;
    component.navigation.subscribe(() => navigationCount++);
    const click = new MouseEvent('click', { button: 1, cancelable: true });
    click.preventDefault();
    links[1].dispatchEvent(click);
    expect(navigationCount).toBe(1);
  });

  it('expands categories independently without closing the mobile menu', async () => {
    let navigationCount = 0;
    component.navigation.subscribe(() => navigationCount++);
    await toggle('materiais');
    await toggle('atividades');
    expect(section('materiais').querySelector('button')!.getAttribute('aria-expanded')).toBe(
      'true',
    );
    expect(section('atividades').querySelector('.submenu-panel')!.classList.contains('open')).toBe(
      true,
    );
    expect(section('tutoriais').querySelector('button')!.getAttribute('aria-expanded')).toBe(
      'false',
    );
    await toggle('materiais');
    expect(section('materiais').querySelector('.submenu-panel')!.classList.contains('open')).toBe(
      false,
    );
    expect(section('atividades').querySelector('button')!.getAttribute('aria-expanded')).toBe(
      'true',
    );
    expect(navigationCount).toBe(0);
  });

  it('keeps the assignment grouped under activities and standalone tutorials separate', () => {
    const activities = section('atividades').querySelectorAll('a');
    expect(activities).toHaveLength(1);
    expect(activities[0].textContent).toContain(
      'Trabalho Prático — Arquitetura Orientada a Eventos',
    );
    expect(activities[0].getAttribute('href')).toContain('sequencia=trabalho-pratico-eda');
    const tutorials = section('tutoriais').querySelectorAll('a');
    expect(tutorials).toHaveLength(1);
    expect(tutorials[0].getAttribute('href')).toBe('/tutoriais/dlq');
  });

  it('links every material directly to its study page and emits navigation on selection', async () => {
    await toggle('materiais');
    const links = section('materiais').querySelectorAll('a');
    const materials = CONTENT_INDEX.filter(
      (entry) => entry.type === 'material' && entry.resourceType === 'slides',
    );
    expect(links).toHaveLength(6);
    expect([...links].map((link) => link.getAttribute('href'))).toEqual(
      materials.map((entry) => '/materiais/' + entry.slug),
    );
    let navigationCount = 0;
    component.navigation.subscribe(() => navigationCount++);
    // Prevent the test router (which has no reader routes) from following this click.
    const click = new MouseEvent('click', { button: 1, cancelable: true });
    click.preventDefault();
    links[0].dispatchEvent(click);
    expect(navigationCount).toBe(1);
  });

  it('collapses the complete discipline tree', async () => {
    fixture.nativeElement.querySelector('.discipline-toggle').click();
    await fixture.whenStable();
    expect(component.isOpen('arquitetura-software')).toBe(true);
    await toggle('materiais');
    fixture.nativeElement.querySelector('.discipline-toggle').click();
    await fixture.whenStable();
    expect(component.isOpen('arquitetura-software')).toBe(false);
    expect(
      fixture.nativeElement.querySelector('#arquitetura-software-menu').classList.contains('open'),
    ).toBe(false);
  });

  it('expands the desktop rail on hover and hides submenus when the pointer leaves', async () => {
    component.usesIconRail.set(true);
    await fixture.whenStable();
    expect(component.isRailExpanded()).toBe(false);
    fixture.nativeElement.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(component.isRailExpanded()).toBe(true);
    fixture.nativeElement.querySelector('.discipline-toggle').click();
    await fixture.whenStable();
    expect(
      fixture.nativeElement.querySelector('#arquitetura-software-menu').classList.contains('open'),
    ).toBe(true);
    fixture.nativeElement.dispatchEvent(new MouseEvent('mouseleave'));
    await fixture.whenStable();
    expect(component.isRailExpanded()).toBe(false);
    expect(
      fixture.nativeElement.querySelector('#arquitetura-software-menu').classList.contains('open'),
    ).toBe(false);
    expect(
      fixture.nativeElement.querySelector('.discipline-toggle').getAttribute('aria-expanded'),
    ).toBe('false');
    fixture.nativeElement.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(
      fixture.nativeElement.querySelector('#arquitetura-software-menu').classList.contains('open'),
    ).toBe(true);
  });
});
