import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'cp-forgot-password-page',
  imports: [FormsModule, NgIf, RouterLink],
  template: `
    <div class="auth-simple-shell">
      <section class="auth-simple-card">
        <span class="eyebrow">Developer Recovery</span>
        <h1>Forgot Password</h1>
        <p>Enter the account email. In this development environment, a temporary password is generated immediately.</p>

        <form class="auth-form" (ngSubmit)="submit()">
          <label>
            <span>Email</span>
            <input type="email" name="email" [(ngModel)]="email" required />
          </label>
          <div class="auth-actions">
            <button type="submit" class="primary" [disabled]="auth.busy()">Generate temporary password</button>
            <a routerLink="/login">Back to login</a>
          </div>
        </form>

        <p class="auth-error" *ngIf="auth.error()">{{ auth.error() }}</p>

        <section class="reset-result" *ngIf="auth.forgotPasswordResult() as result">
          <strong>{{ result.message }}</strong>
          <div>
            <span>Temporary password</span>
            <code>{{ result.temporaryPassword }}</code>
          </div>
        </section>
      </section>
    </div>
  `,
  styles: [`
    :host{display:block;min-height:100vh;background:#f4f7fb;font-family:Inter,"Segoe UI",Arial,sans-serif;color:#152132}
    .auth-simple-shell{min-height:100vh;display:grid;place-items:center;padding:24px}
    .auth-simple-card{width:min(520px,100%);display:grid;gap:16px;padding:28px;border:1px solid #d7e0ea;border-radius:10px;background:#fff;box-shadow:0 18px 48px rgba(17,24,39,.08)}
    .eyebrow{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#245b8f}
    h1{margin:0;font-size:30px}
    p{margin:0;color:#5c6675;line-height:1.5}
    .auth-form{display:grid;gap:14px}
    label{display:grid;gap:6px}
    label span{font-size:12px;font-weight:700;color:#3b4757}
    input{height:40px;border:1px solid #cfd8e3;border-radius:8px;padding:0 12px;font:inherit;background:#fbfdff}
    .auth-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    .primary{height:40px;padding:0 18px;border:1px solid #245b8f;border-radius:8px;background:#245b8f;color:#fff;font:inherit;font-weight:700;cursor:pointer}
    a{color:#245b8f;text-decoration:none;font-size:13px}
    .auth-error{color:#b42318;font-size:12px;font-weight:700}
    .reset-result{display:grid;gap:8px;padding:16px;border:1px solid #c8dfd0;border-radius:8px;background:#f4fbf6}
    .reset-result strong{color:#146c43}
    .reset-result div{display:flex;justify-content:space-between;gap:12px;align-items:center}
    code{padding:4px 8px;border-radius:6px;background:#152132;color:#fff}
  `],
})
export class ForgotPasswordPageComponent {
  email = '';

  constructor(readonly auth: AuthService) {}

  async submit(): Promise<void> {
    await this.auth.forgotPassword(this.email.trim());
  }
}
