import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SecurityProject } from '../../data/portfolio.data';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  template: `
    @if (project) {
      <div class="modal-backdrop" (click)="close.emit()" role="dialog" aria-modal="true">
        <div class="modal-card" (click)="$event.stopPropagation()">
          <div class="modal-header">
            <div>
              <span class="modal-badge">{{ project.severityBadge }} · {{ project.scope }} // {{ project.year }}</span>
              <h3>{{ project.title }}</h3>
            </div>
            <button type="button" class="close-btn" (click)="close.emit()" aria-label="Close modal">✕</button>
          </div>

          <p class="modal-summary">{{ project.summary }}</p>

          <div class="impact-banner">
            <span class="impact-label">KEY IMPACT</span>
            <p>{{ project.impact }}</p>
          </div>

          <div class="modal-grid">
            <div class="modal-section">
              <h4>Methodology</h4>
              <ul>
                @for (step of project.methodology; track step) {
                  <li>{{ step }}</li>
                }
              </ul>
            </div>

            <div class="modal-section">
              <h4>Findings &amp; Outcomes</h4>
              <ul>
                @for (finding of project.findings; track finding) {
                  <li>{{ finding }}</li>
                }
              </ul>
            </div>
          </div>

          <div class="modal-footer">
            <div class="stack-row">
              @for (tech of project.stack; track tech) {
                <span class="tech-pill">{{ tech }}</span>
              }
            </div>
            <div class="modal-actions">
              @if (project.liveUrl) {
                <a [href]="project.liveUrl" target="_blank" rel="noopener" class="btn-primary">
                  Live Demo ↗
                </a>
              }
              @if (project.githubUrl) {
                <a [href]="project.githubUrl" target="_blank" rel="noopener" class="btn-primary">
                  View Repository ↗
                </a>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: rgba(15, 23, 42, 0.55);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.18s ease-out;
    }

    .modal-card {
      width: 100%;
      max-width: 760px;
      max-height: 90vh;
      overflow-y: auto;
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: 16px;
      padding: 28px;
      box-shadow: 0 30px 80px rgba(24, 24, 27, 0.2);
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 14px;
    }

    .modal-badge {
      display: inline-block;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      color: var(--accent-indigo);
      margin-bottom: 6px;
      letter-spacing: 0.08em;
    }

    h3 {
      font-size: 1.45rem;
      color: var(--ink-primary);
    }

    .close-btn {
      background: var(--bg-muted);
      border: 1px solid var(--border-light);
      color: var(--ink-secondary);
      width: 34px;
      height: 34px;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.15s ease;
    }

    .close-btn:hover {
      color: var(--ink-primary);
      border-color: var(--border-medium);
    }

    .modal-summary {
      color: var(--ink-secondary);
      line-height: 1.65;
      margin-bottom: 18px;
    }

    .impact-banner {
      background: var(--accent-emerald-soft);
      border: 1px solid rgba(5, 150, 105, 0.25);
      border-radius: 10px;
      padding: 14px 16px;
      margin-bottom: 22px;
    }

    .impact-label {
      font-family: var(--font-mono);
      font-size: 0.68rem;
      color: var(--accent-emerald);
      letter-spacing: 0.08em;
      display: block;
      margin-bottom: 4px;
    }

    .impact-banner p {
      color: var(--ink-primary);
      font-size: 0.94rem;
    }

    .modal-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 20px;
      margin-bottom: 24px;
    }

    .modal-section h4 {
      font-size: 0.95rem;
      color: var(--ink-primary);
      margin-bottom: 10px;
      font-family: var(--font-mono);
    }

    .modal-section ul {
      margin: 0;
      padding-left: 18px;
      color: var(--ink-secondary);
      font-size: 0.9rem;
      line-height: 1.6;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .modal-footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      padding-top: 18px;
      border-top: 1px solid var(--border-light);
    }

    .stack-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .tech-pill {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      padding: 4px 10px;
      border-radius: 6px;
      background: var(--bg-muted);
      border: 1px solid var(--border-light);
      color: var(--ink-secondary);
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 18px;
      border-radius: 999px;
      background: var(--ink-primary);
      color: #ffffff;
      font-weight: 600;
      font-size: 0.88rem;
      transition: transform 0.15s ease;
    }

    .btn-primary:hover {
      transform: translateY(-1px);
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `],
})
export class ProjectModalComponent {
  @Input() project: SecurityProject | null = null;
  @Output() close = new EventEmitter<void>();
}
