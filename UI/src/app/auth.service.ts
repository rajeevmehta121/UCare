import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthSession, DevAuthUser, ForgotPasswordResult, RegisterCompanyPayload } from './auth.models';
import { MockDataService } from './mock-data.service';

const apiBase = 'http://127.0.0.1:50009';
const storageKey = 'ucare.auth.session';
const logoutMarkerKey = 'ucare.auth.explicit-logout';
const fallbackDevUsers: DevAuthUser[] = [
  {
    displayName: 'Raj Mehta',
    email: 'raj.mehta@formulabz.example',
    password: 'DevRaj@50009',
    tenantCode: 'SCCN',
    tenantName: 'Sunrise Community Care Network',
    roleSummary: 'Demo navigator, configuration admin, executive analyst',
    demoOnly: false,
  },
  {
    displayName: 'Maria Lopez',
    email: 'maria.lopez@sunrise.example',
    password: 'DevMaria@50009',
    tenantCode: 'SCCN',
    tenantName: 'Sunrise Community Care Network',
    roleSummary: 'Center admin, intake, dispatcher, compliance, billing viewer',
    demoOnly: false,
  },
  {
    displayName: 'Dr. Maya Patel',
    email: 'maya.patel@brightpath.example',
    password: 'DevMaya@50009',
    tenantCode: 'BPBHG',
    tenantName: 'BrightPath Behavioral Health Group',
    roleSummary: 'Clinical director, treatment planning, AI review',
    demoOnly: false,
  },
  {
    displayName: 'Sarah Nguyen',
    email: 'sarah.nguyen@brightpath.example',
    password: 'DevSarah@50009',
    tenantCode: 'BPBHG',
    tenantName: 'BrightPath Behavioral Health Group',
    roleSummary: 'RBT service delivery and documentation',
    demoOnly: false,
  },
  {
    displayName: 'Luis Ramirez',
    email: 'luis.ramirez@sunrise.example',
    password: 'DevLuis@50009',
    tenantCode: 'SCCN',
    tenantName: 'Sunrise Community Care Network',
    roleSummary: 'Driver, assigned route only',
    demoOnly: false,
  },
  {
    displayName: 'James Carter',
    email: 'james.carter@horizon.example',
    password: 'DevJames@50009',
    tenantCode: 'HALS',
    tenantName: 'Horizon Ability & Living Services',
    roleSummary: 'IDD director, compliance and medication oversight',
    demoOnly: false,
  },
  {
    displayName: 'David Chen',
    email: 'david.chen@carerx.example',
    password: 'DevDavid@50009',
    tenantCode: 'SCCN',
    tenantName: 'Sunrise Community Care Network',
    roleSummary: 'Partner portal user',
    demoOnly: false,
  },
  {
    displayName: 'Elaine Carter',
    email: 'elaine.carter@family.example',
    password: 'DevElaine@50009',
    tenantCode: 'BPBHG',
    tenantName: 'BrightPath Behavioral Health Group',
    roleSummary: 'Family portal access',
    demoOnly: false,
  },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly session = signal<AuthSession | null>(this.restoreInitialSession());
  readonly devUsers = signal<DevAuthUser[]>([]);
  readonly busy = signal(false);
  readonly error = signal<string | null>(null);
  readonly forgotPasswordResult = signal<ForgotPasswordResult | null>(null);
  readonly isAuthenticated = computed(() => !!this.session());

  constructor(private readonly data: MockDataService, private readonly router: Router) {
    if (this.session()) {
      this.data.applyAuthSession(this.session());
    }
  }

  async loadDevUsers(): Promise<void> {
    if (this.devUsers().length) return;
    try {
      const response = await fetch(`${apiBase}/api/auth/dev-users`);
      if (!response.ok) throw new Error('Unable to load development login users.');
      this.devUsers.set(await response.json() as DevAuthUser[]);
    } catch {
      this.devUsers.set(fallbackDevUsers);
    }
  }

  async login(email: string, password: string): Promise<boolean> {
    this.busy.set(true);
    this.error.set(null);
    this.forgotPasswordResult.set(null);
    try {
      const response = await fetch(`${apiBase}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({ message: 'Login failed.' }));
        this.error.set(body.message ?? 'Login failed.');
        return false;
      }

      const session = await response.json() as AuthSession;
      this.commitSession(session);
      await this.router.navigateByUrl('/work');
      return true;
    } finally {
      this.busy.set(false);
    }
  }

  async forgotPassword(email: string): Promise<ForgotPasswordResult | null> {
    this.busy.set(true);
    this.error.set(null);
    this.forgotPasswordResult.set(null);
    try {
      const response = await fetch(`${apiBase}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const body = await response.json();
      if (!response.ok) {
        this.error.set(body.message ?? 'Password reset failed.');
        return null;
      }
      const result: ForgotPasswordResult = {
        message: body.message,
        temporaryPassword: body.temporaryPassword,
      };
      this.forgotPasswordResult.set(result);
      return result;
    } finally {
      this.busy.set(false);
    }
  }

  async registerCompany(payload: RegisterCompanyPayload): Promise<boolean> {
    this.busy.set(true);
    this.error.set(null);
    try {
      const response = await fetch(`${apiBase}/api/auth/register-company`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok) {
        this.error.set(body.message ?? 'Company registration failed.');
        return false;
      }
      const session = body.session as AuthSession;
      this.commitSession(session);
      await this.loadDevUsers().catch(() => undefined);
      await this.router.navigateByUrl('/work');
      return true;
    } finally {
      this.busy.set(false);
    }
  }

  async logout(): Promise<void> {
    this.session.set(null);
    localStorage.removeItem(storageKey);
    localStorage.setItem(logoutMarkerKey, 'true');
    this.data.applyAuthSession(null);
    await this.router.navigateByUrl('/login');
  }

  private commitSession(session: AuthSession): void {
    this.session.set(session);
    localStorage.setItem(storageKey, JSON.stringify(session));
    localStorage.removeItem(logoutMarkerKey);
    this.data.applyAuthSession(session);
  }

  private restoreInitialSession(): AuthSession | null {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        return JSON.parse(saved) as AuthSession;
      } catch {
        localStorage.removeItem(storageKey);
      }
    }
    if (localStorage.getItem(logoutMarkerKey) === 'true') return null;
    return null;
  }
}
