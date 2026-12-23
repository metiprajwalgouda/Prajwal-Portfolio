import {
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  PORTFOLIO_DATA,
  ProjectCategory,
  SecurityProject,
} from './data/portfolio.data';
import { TerminalWidgetComponent } from './components/terminal-widget/terminal-widget';
import { ProjectModalComponent } from './components/project-modal/project-modal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, TerminalWidgetComponent, ProjectModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  @ViewChild(TerminalWidgetComponent) terminal?: TerminalWidgetComponent;

  protected readonly data = PORTFOLIO_DATA;
  protected readonly categories: ProjectCategory[] = [
    'All',
    'Blue Team',
    'AppSec',
    'Research',
    'Frontend',
  ];

  protected readonly selectedCategory = signal<ProjectCategory>('All');
  protected readonly spotlightProjectId = signal<string>(PORTFOLIO_DATA.projects[0].id);
  protected readonly selectedProject = signal<SecurityProject | null>(null);
  protected readonly mobileMenuOpen = signal(false);
  protected readonly activeRoleIndex = signal(0);
  protected readonly messageSent = signal(false);
  protected readonly emailCopied = signal(false);

  protected contactForm = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  protected readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    if (cat === 'All') return this.data.projects;
    return this.data.projects.filter((p) => p.category === cat);
  });

  protected readonly spotlightProject = computed(() => {
    const list = this.filteredProjects();
    return list.find((p) => p.id === this.spotlightProjectId()) ?? list[0];
  });

  protected readonly activeRole = computed(
    () => this.data.profile.roles[this.activeRoleIndex()]
  );

  private roleTimer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.roleTimer = setInterval(() => {
      this.activeRoleIndex.update(
        (i) => (i + 1) % this.data.profile.roles.length
      );
    }, 3200);
  }

  ngOnDestroy(): void {
    if (this.roleTimer) clearInterval(this.roleTimer);
  }

  @HostListener('window:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    const tag = (event.target as HTMLElement)?.tagName;
    if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
      event.preventDefault();
      this.focusTerminal();
    }
  }

  focusTerminal(): void {
    const el = document.getElementById('terminal-dock');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => this.terminal?.focusInput(), 200);
  }

  scrollToSection(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  setCategory(cat: ProjectCategory): void {
    this.selectedCategory.set(cat);
    const list = this.filteredProjects();
    if (list.length > 0 && !list.some((p) => p.id === this.spotlightProjectId())) {
      this.spotlightProjectId.set(list[0].id);
    }
  }

  selectSpotlight(id: string): void {
    this.spotlightProjectId.set(id);
  }

  openProject(project: SecurityProject): void {
    this.selectedProject.set(project);
  }

  closeProject(): void {
    this.selectedProject.set(null);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  copyEmail(): void {
    navigator.clipboard?.writeText(this.data.profile.email);
    this.emailCopied.set(true);
    setTimeout(() => this.emailCopied.set(false), 2000);
  }

  submitContact(): void {
    if (
      !this.contactForm.name.trim() ||
      !this.contactForm.email.trim() ||
      !this.contactForm.message.trim()
    ) {
      return;
    }
    this.messageSent.set(true);
    this.contactForm = { name: '', email: '', subject: '', message: '' };
    setTimeout(() => this.messageSent.set(false), 5000);
  }
}
