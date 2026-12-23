import { Component, ElementRef, EventEmitter, Output, ViewChild, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PORTFOLIO_DATA, SecurityProject } from '../../data/portfolio.data';

interface TerminalLine {
  type: 'cmd' | 'output' | 'accent' | 'warn' | 'error';
  text: string;
}

@Component({
  selector: 'app-terminal-widget',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="terminal-shell" (click)="focusInput()">
      <div class="terminal-header">
        <div class="header-left">
          <div class="traffic-lights">
            <span class="dot red"></span>
            <span class="dot amber"></span>
            <span class="dot green"></span>
          </div>
          <span class="terminal-title">{{ handle }}&#64;recon-node:~/dossier</span>
        </div>
        <div class="header-right">
          <span class="kbd-hint">↑↓ history</span>
          <span class="terminal-badge">LIVE SHELL</span>
        </div>
      </div>

      <div class="terminal-body" #scrollContainer>
        @for (line of history(); track $index) {
          <div class="term-line" [class]="'term-' + line.type">
            @if (line.type === 'cmd') {
              <span class="prompt">{{ handle }}&#64;sec:~$</span>
            }
            <span class="line-text">{{ line.text }}</span>
          </div>
        }

        <form class="term-input-row" (ngSubmit)="runCommand()">
          <span class="prompt">{{ handle }}&#64;sec:~$</span>
          <input
            #cmdInput
            type="text"
            [(ngModel)]="currentCmd"
            (keydown)="onKeyDown($event)"
            name="cmd"
            autocomplete="off"
            spellcheck="false"
            placeholder="try 'scan', 'ls', 'whoami', 'open 1', or 'help'..."
            aria-label="Terminal command input"
          />
        </form>
      </div>

      <div class="terminal-quick-cmds">
        <span class="quick-label">RUN //</span>
        @for (cmd of quickCommands; track cmd) {
          <button
            type="button"
            class="quick-chip"
            (click)="executeQuick(cmd); $event.stopPropagation()"
          >
            {{ cmd }}
          </button>
        }
      </div>
    </div>
  `,
  styles: [`
    .terminal-shell {
      background: #0f172a;
      border: 1px solid rgba(15, 23, 42, 0.25);
      border-radius: 10px;
      box-shadow:
        0 20px 50px rgba(15, 23, 42, 0.16),
        0 0 0 1px rgba(15, 23, 42, 0.05);
      overflow: hidden;
      font-family: var(--font-mono);
      display: flex;
      flex-direction: column;
      position: relative;
      color: #e2e8f0;
    }

    .terminal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 14px;
      background: #1e293b;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      gap: 10px;
    }

    .header-left,
    .header-right {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .traffic-lights {
      display: flex;
      gap: 6px;
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
    .dot.red { background: #ef4444; }
    .dot.amber { background: #ffb703; }
    .dot.green { background: #10b981; }

    .terminal-title {
      font-size: 0.74rem;
      color: #cbd5e1;
    }

    .kbd-hint {
      font-size: 0.66rem;
      color: #94a3b8;
    }

    .terminal-badge {
      font-size: 0.63rem;
      padding: 2px 8px;
      border-radius: 4px;
      background: rgba(45, 212, 191, 0.14);
      color: #2dd4bf;
      border: 1px solid rgba(45, 212, 191, 0.35);
      letter-spacing: 0.08em;
    }

    .terminal-body {
      padding: 16px;
      height: 300px;
      overflow-y: auto;
      font-size: 0.8rem;
      line-height: 1.62;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .term-line {
      display: flex;
      gap: 8px;
      white-space: pre-wrap;
      word-break: break-word;
    }

    .term-cmd { color: #f8fafc; }
    .term-output { color: #cbd5e1; }
    .term-accent { color: #2dd4bf; }
    .term-warn { color: #fbbf24; }
    .term-error { color: #f87171; }

    .prompt {
      color: #34d399;
      font-weight: 600;
      flex-shrink: 0;
    }

    .term-input-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 6px;
    }

    .term-input-row input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      color: #f8fafc;
      font-family: var(--font-mono);
      font-size: 0.8rem;
      caret-color: #2dd4bf;
    }

    .term-input-row input::placeholder {
      color: #64748b;
      font-size: 0.74rem;
    }

    .terminal-quick-cmds {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      padding: 10px 14px;
      background: #1e293b;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .quick-label {
      font-size: 0.68rem;
      color: #fbbf24;
      letter-spacing: 0.08em;
      margin-right: 4px;
    }

    .quick-chip {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      padding: 4px 10px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #e2e8f0;
      transition: all 0.15s ease;
    }

    .quick-chip:hover {
      color: #2dd4bf;
      border-color: rgba(45, 212, 191, 0.45);
      background: rgba(45, 212, 191, 0.12);
    }
  `],
})
export class TerminalWidgetComponent {
  @ViewChild('cmdInput') cmdInput?: ElementRef<HTMLInputElement>;
  @ViewChild('scrollContainer') scrollContainer?: ElementRef<HTMLDivElement>;

  @Output() navigateSection = new EventEmitter<string>();
  @Output() openProjectModal = new EventEmitter<SecurityProject>();

  protected readonly handle = PORTFOLIO_DATA.profile.handle.toLowerCase();
  protected readonly quickCommands = ['scan', 'whoami', 'ls', 'projects', 'open 1', 'certs', 'clear'];
  protected currentCmd = '';

  private cmdHistory: string[] = [];
  private historyIdx = -1;

  protected readonly history = signal<TerminalLine[]>([
    { type: 'accent', text: `[+] Operator shell ready — ${PORTFOLIO_DATA.profile.name} (${PORTFOLIO_DATA.profile.title})` },
    { type: 'warn', text: `[!] Tip: Run 'scan' for a recon summary, 'open 1' to inspect a project, or 'help' for all commands.` },
  ]);

  focusInput(): void {
    this.cmdInput?.nativeElement.focus();
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (this.cmdHistory.length === 0) return;
      this.historyIdx = Math.min(this.historyIdx + 1, this.cmdHistory.length - 1);
      this.currentCmd = this.cmdHistory[this.cmdHistory.length - 1 - this.historyIdx];
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (this.historyIdx <= 0) {
        this.historyIdx = -1;
        this.currentCmd = '';
      } else {
        this.historyIdx -= 1;
        this.currentCmd = this.cmdHistory[this.cmdHistory.length - 1 - this.historyIdx];
      }
    }
  }

  executeQuick(cmd: string): void {
    this.currentCmd = cmd;
    this.runCommand();
  }

  runCommand(): void {
    const raw = this.currentCmd.trim();
    if (!raw) return;

    this.cmdHistory.push(raw);
    this.historyIdx = -1;
    this.currentCmd = '';

    const parts = raw.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    if (cmd === 'clear') {
      this.history.set([]);
      return;
    }

    const nextLines: TerminalLine[] = [{ type: 'cmd', text: raw }];

    switch (cmd) {
      case 'help':
        nextLines.push(
          { type: 'accent', text: 'Available Operator Commands:' },
          { type: 'output', text: '  scan              — Simulated recon & capability summary' },
          { type: 'output', text: '  whoami            — Operator profile & availability' },
          { type: 'output', text: '  ls                — List dossier sections' },
          { type: 'output', text: '  goto <section>    — Jump to (about | projects | skills | certs | contact)' },
          { type: 'output', text: '  projects          — List projects with index numbers' },
          { type: 'output', text: '  open <1-5>        — Open project case study modal directly' },
          { type: 'output', text: '  certs             — Verified certifications' },
          { type: 'output', text: '  contact           — Email & profile links' },
          { type: 'output', text: '  clear             — Clear terminal buffer' }
        );
        break;

      case 'scan':
        nextLines.push(
          { type: 'warn', text: `[*] Starting Nmap-style capability scan on ${PORTFOLIO_DATA.profile.handle}...` },
          { type: 'output', text: 'PORT      STATE  SERVICE           DETAILS' },
          { type: 'accent', text: '10050/tcp open  soc-noc-lab       Zabbix 7.0, SNMP, journalctl, SMTP/Telegram' },
          { type: 'accent', text: '443/tcp   open  iam-cloud-sec     AWS S3/IAM, Zero Trust SQL, Least Privilege' },
          { type: 'accent', text: '8080/tcp  open  net-forensics     Wireshark, tcpdump, PCAPs, CyberChef' },
          { type: 'output', text: '5000/tcp  open  python-ml-dev     Python, FastAPI, C/C++, SQL, Android' },
          { type: 'warn', text: '[+] Scan complete: 4 active capability ports discovered.' }
        );
        break;

      case 'ls':
        nextLines.push(
          { type: 'accent', text: '-rw-r--r--  about.txt    (Target Roles: SOC, NOC, IAM, Cloud Security)' },
          { type: 'accent', text: 'drwxr-xr-x  projects/    (5 Projects incl. PopTech, Zero Trust SQL & Zabbix)' },
          { type: 'accent', text: 'drwxr-xr-x  skills/      (SOC & NOC, IAM & Cloud, Networking, Code)' },
          { type: 'accent', text: '-rw-r--r--  certs.txt    (SC-900, OCI Networking, IBM, NPTEL)' },
          { type: 'accent', text: '-rw-r--r--  contact.txt  (Email, Mobile, WhatsApp & Social Links)' }
        );
        break;

      case 'goto': {
        const map: Record<string, string> = {
          arsenal: 'arsenal',
          skills: 'arsenal',
          ops: 'operations',
          projects: 'operations',
          dossier: 'dossier',
          about: 'about',
          certs: 'certs',
          contact: 'contact',
        };
        const target = arg ? map[arg] : undefined;
        if (target) {
          nextLines.push({ type: 'accent', text: `[+] Navigating to #${target}...` });
          this.navigateSection.emit(target);
        } else {
          nextLines.push({ type: 'error', text: 'Usage: goto <about|projects|skills|certs|contact>' });
        }
        break;
      }

      case 'whoami':
        nextLines.push(
          { type: 'accent', text: `${PORTFOLIO_DATA.profile.name} // ${PORTFOLIO_DATA.profile.handle}` },
          { type: 'output', text: `Role:     ${PORTFOLIO_DATA.profile.title}` },
          { type: 'output', text: `Location: ${PORTFOLIO_DATA.profile.location}` },
          { type: 'warn', text: `Status:   ${PORTFOLIO_DATA.profile.availability}` }
        );
        break;

      case 'projects':
        PORTFOLIO_DATA.projects.forEach((proj, idx) => {
          nextLines.push({
            type: 'accent',
            text: `[${idx + 1}] ${proj.title} (${proj.category})`,
          });
          nextLines.push({ type: 'output', text: `    -> ${proj.impact}` });
        });
        nextLines.push({ type: 'warn', text: `Run 'open 1' .. 'open ${PORTFOLIO_DATA.projects.length}' to inspect a case study.` });
        break;

      case 'open': {
        const idx = Number(arg) - 1;
        const proj = PORTFOLIO_DATA.projects[idx];
        if (proj) {
          nextLines.push({ type: 'accent', text: `[+] Opening dossier for "${proj.title}"...` });
          this.openProjectModal.emit(proj);
        } else {
          nextLines.push({ type: 'error', text: `Invalid project index. Try 'open 1' to 'open ${PORTFOLIO_DATA.projects.length}'.` });
        }
        break;
      }

      case 'certs':
        PORTFOLIO_DATA.certifications.forEach((cert) => {
          nextLines.push({
            type: cert.status === 'Verified' ? 'accent' : 'warn',
            text: `• ${cert.name} (${cert.issuer}) — ${cert.status} [${cert.date}]`,
          });
        });
        break;

      case 'contact':
        nextLines.push(
          { type: 'accent', text: `Email:    ${PORTFOLIO_DATA.profile.email}` },
          { type: 'output', text: `Mobile:   ${PORTFOLIO_DATA.profile.phone}` },
          { type: 'output', text: `WhatsApp: ${PORTFOLIO_DATA.profile.whatsapp}` },
          { type: 'output', text: `LinkedIn: ${PORTFOLIO_DATA.profile.socials.linkedin}` },
          { type: 'output', text: `GitHub:   ${PORTFOLIO_DATA.profile.socials.github}` },
          { type: 'output', text: `THM:      ${PORTFOLIO_DATA.profile.socials.tryhackme}` }
        );
        break;

      default:
        nextLines.push({
          type: 'error',
          text: `zsh: command not found: ${raw}. Type 'help' for valid commands.`,
        });
        break;
    }

    this.history.update((prev) => [...prev, ...nextLines]);
    setTimeout(() => {
      const el = this.scrollContainer?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    }, 0);
  }
}
