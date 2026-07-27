import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';
import { DevAuthUser } from '../../auth.models';

@Component({
  selector: 'cp-login-page',
  imports: [FormsModule, NgFor, NgIf, RouterLink],
  template: `
    <div class="auth-shell">
      <section class="auth-hero">
        <div class="auth-brand">Unified Care</div>
        <h1>Operations access with production-style control.</h1>
        <p>Compact ERP sign-in with seeded development accounts, tenant context, and super-admin onboarding.</p>
        <div class="auth-hero-grid">
          <article><strong>Multi-tenant</strong><span>Company and owner are created together.</span></article>
          <article><strong>Controlled access</strong><span>Role, tenant, and super-admin scope are explicit from login onward.</span></article>
          <article><strong>Developer ready</strong><span>Every active seeded user is listed below for the current dev environment.</span></article>
        </div>
      </section>

      <section class="auth-card">
        <header>
          <span class="eyebrow">Developer Access</span>
          <h2>Sign In</h2>
          <p>Use any seeded account below or sign in with a newly registered company owner.</p>
        </header>

        <form class="auth-form" (ngSubmit)="submit()">
          <label>
            <span>Email</span>
            <input type="email" name="email" [(ngModel)]="email" autocomplete="username" required />
          </label>
          <label>
            <span>Password</span>
            <input [type]="showPassword ? 'text' : 'password'" name="password" [(ngModel)]="password" autocomplete="current-password" required />
          </label>
          <label class="toggle-row">
            <input type="checkbox" name="showPassword" [(ngModel)]="showPassword" />
            <span>Show password</span>
          </label>

          <div class="auth-actions">
            <button type="submit" class="primary" [disabled]="auth.busy()">Sign In</button>
            <a routerLink="/forgot-password">Forgot password</a>
            <a routerLink="/register-company">Register company</a>
          </div>

          <p class="auth-error" *ngIf="auth.error()">{{ auth.error() }}</p>
        </form>

        <section class="dev-users" *ngIf="users.length">
          <div class="dev-users-head">
            <strong>Development Accounts</strong>
            <span>Click any row to fill the form.</span>
          </div>
          <button type="button" class="dev-user-row" *ngFor="let user of users" (click)="use(user)">
            <div>
              <b>{{ user.displayName }}</b>
              <small>{{ user.roleSummary }} · {{ user.tenantCode }} · {{ user.tenantName }}</small>
            </div>
            <div class="dev-credentials">
              <span>{{ user.email }}</span>
              <strong>{{ user.password }}</strong>
            </div>
          </button>
        </section>
      </section>
    </div>
  `,
  styles: [`
    :host{display:block;min-height:100vh;background:linear-gradient(180deg,#eef3f8 0%,#f8fbfd 100%);font-family:Inter,"Segoe UI",Arial,sans-serif;color:#152132}
    .auth-shell{min-height:100vh;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(420px,560px);gap:24px;padding:32px}
    .auth-hero,.auth-card{border:1px solid #d7e0ea;border-radius:10px;background:#fff;box-shadow:0 18px 48px rgba(17,24,39,.08)}
    .auth-hero{display:grid;align-content:start;gap:16px;padding:32px;background:linear-gradient(180deg,#103754 0%,#164a6f 100%);color:#f8fbff}
    .auth-brand{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8fd0ff}
    h1,h2{margin:0;letter-spacing:0}
    h1{font-size:34px;line-height:1.08;max-width:12ch}
    p{margin:0;line-height:1.5}
    .auth-hero p{max-width:56ch;color:#d5e5f5}
    .auth-hero-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-top:auto}
    .auth-hero-grid article{display:grid;gap:4px;padding:14px;border:1px solid rgba(255,255,255,.12);border-radius:8px;background:rgba(255,255,255,.06)}
    .auth-hero-grid strong{font-size:13px}
    .auth-hero-grid span{font-size:12px;color:#d5e5f5}
    .auth-card{display:grid;align-content:start;gap:18px;padding:28px}
    .eyebrow{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#245b8f}
    .auth-card p{color:#5c6675}
    .auth-form{display:grid;gap:14px}
    label{display:grid;gap:6px}
    label span{font-size:12px;font-weight:700;color:#3b4757}
    input{height:40px;border:1px solid #cfd8e3;border-radius:8px;padding:0 12px;font:inherit;background:#fbfdff}
    input:focus{outline:2px solid #7aa7d9;outline-offset:1px}
    .toggle-row{display:flex;align-items:center;gap:8px}
    .toggle-row input{width:16px;height:16px}
    .auth-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    .primary{height:40px;padding:0 18px;border:1px solid #245b8f;border-radius:8px;background:#245b8f;color:#fff;font:inherit;font-weight:700;cursor:pointer}
    a{color:#245b8f;text-decoration:none;font-size:13px}
    .auth-error{color:#b42318;font-size:12px;font-weight:700}
    .dev-users{display:grid;gap:8px;border-top:1px solid #e2e8f0;padding-top:18px}
    .dev-users-head{display:flex;justify-content:space-between;gap:12px;align-items:center}
    .dev-users-head span{font-size:12px;color:#5c6675}
    .dev-user-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px;border:1px solid #d7e0ea;border-radius:8px;background:#fbfdff;text-align:left;cursor:pointer}
    .dev-user-row small,.dev-credentials span{display:block;color:#5c6675;font-size:12px}
    .dev-credentials{display:grid;justify-items:end;gap:2px}
    .dev-credentials strong{font-size:13px;color:#152132}
    @media(max-width:960px){.auth-shell{grid-template-columns:1fr;padding:18px}.auth-hero-grid{grid-template-columns:1fr}.auth-card{padding:20px}}
  `],
})
export class LoginPageComponent {
  email = '';
  password = '';
  showPassword = false;

  get users(): DevAuthUser[] {
    return this.auth.devUsers();
  }

  constructor(readonly auth: AuthService) {
    void this.auth.loadDevUsers();
  }

  async submit(): Promise<void> {
    await this.auth.login(this.email.trim(), this.password);
  }

  use(user: DevAuthUser): void {
    this.email = user.email;
    this.password = user.password;
  }
}
