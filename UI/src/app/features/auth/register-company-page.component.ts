import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'cp-register-company-page',
  imports: [FormsModule, NgIf, RouterLink],
  template: `
    <div class="register-shell">
      <section class="register-card">
        <header>
          <span class="eyebrow">Tenant Onboarding</span>
          <h1>Register Company</h1>
          <p>Create a new company and its owner in one flow. The owner becomes super admin for the tenant immediately.</p>
        </header>

        <form class="register-form" (ngSubmit)="submit()">
          <div class="form-band">
            <strong>Company</strong>
            <div class="grid">
              <label><span>Legal name</span><input name="companyLegalName" [(ngModel)]="companyLegalName" required /></label>
              <label><span>Display / DBA name</span><input name="companyDbaName" [(ngModel)]="companyDbaName" /></label>
              <label><span>Tenant code</span><input name="tenantCode" [(ngModel)]="tenantCode" maxlength="8" required /></label>
              <label><span>Phone</span><input name="companyPhone" [(ngModel)]="companyPhone" required /></label>
            </div>
          </div>

          <div class="form-band">
            <strong>Owner / Super Admin</strong>
            <div class="grid">
              <label><span>First name</span><input name="ownerFirstName" [(ngModel)]="ownerFirstName" required /></label>
              <label><span>Last name</span><input name="ownerLastName" [(ngModel)]="ownerLastName" required /></label>
              <label><span>Email</span><input type="email" name="ownerEmail" [(ngModel)]="ownerEmail" required /></label>
              <label><span>Password</span><input [type]="showPassword ? 'text' : 'password'" name="password" [(ngModel)]="password" required /></label>
              <label><span>Confirm password</span><input [type]="showPassword ? 'text' : 'password'" name="confirmPassword" [(ngModel)]="confirmPassword" required /></label>
            </div>
            <label class="toggle-row">
              <input type="checkbox" name="showPassword" [(ngModel)]="showPassword" />
              <span>Show password</span>
            </label>
          </div>

          <p class="auth-error" *ngIf="validationError">{{ validationError }}</p>
          <p class="auth-error" *ngIf="auth.error()">{{ auth.error() }}</p>

          <div class="auth-actions">
            <button type="submit" class="primary" [disabled]="auth.busy()">Create company and owner</button>
            <a routerLink="/login">Back to login</a>
          </div>
        </form>
      </section>
    </div>
  `,
  styles: [`
    :host{display:block;min-height:100vh;background:linear-gradient(180deg,#f4f8fb 0%,#eef3f8 100%);font-family:Inter,"Segoe UI",Arial,sans-serif;color:#152132}
    .register-shell{min-height:100vh;display:grid;place-items:center;padding:24px}
    .register-card{width:min(860px,100%);display:grid;gap:20px;padding:28px;border:1px solid #d7e0ea;border-radius:10px;background:#fff;box-shadow:0 18px 48px rgba(17,24,39,.08)}
    .eyebrow{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#245b8f}
    h1{margin:0;font-size:30px}
    p{margin:0;color:#5c6675;line-height:1.5}
    .register-form{display:grid;gap:18px}
    .form-band{display:grid;gap:12px;padding:16px;border:1px solid #dfe7ef;border-radius:8px;background:#fbfdff}
    .form-band strong{font-size:13px}
    .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
    label{display:grid;gap:6px}
    label span{font-size:12px;font-weight:700;color:#3b4757}
    input{height:40px;border:1px solid #cfd8e3;border-radius:8px;padding:0 12px;font:inherit;background:#fff}
    .toggle-row{display:flex;align-items:center;gap:8px}
    .toggle-row input{width:16px;height:16px}
    .auth-actions{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    .primary{height:42px;padding:0 18px;border:1px solid #245b8f;border-radius:8px;background:#245b8f;color:#fff;font:inherit;font-weight:700;cursor:pointer}
    a{color:#245b8f;text-decoration:none;font-size:13px}
    .auth-error{color:#b42318;font-size:12px;font-weight:700}
    @media(max-width:820px){.grid{grid-template-columns:1fr}.register-card{padding:20px}}
  `],
})
export class RegisterCompanyPageComponent {
  companyLegalName = '';
  companyDbaName = '';
  tenantCode = '';
  companyPhone = '';
  ownerFirstName = '';
  ownerLastName = '';
  ownerEmail = '';
  password = '';
  confirmPassword = '';
  showPassword = false;
  validationError = '';

  constructor(readonly auth: AuthService) {}

  async submit(): Promise<void> {
    this.validationError = '';
    if (this.password !== this.confirmPassword) {
      this.validationError = 'Password and confirm password must match.';
      return;
    }
    if (this.password.length < 10 || !/[A-Z]/.test(this.password) || !/[0-9]/.test(this.password)) {
      this.validationError = 'Password must be at least 10 characters and include an uppercase letter and a number.';
      return;
    }
    await this.auth.registerCompany({
      companyLegalName: this.companyLegalName.trim(),
      companyDbaName: this.companyDbaName.trim() || undefined,
      tenantCode: this.tenantCode.trim().toUpperCase(),
      companyPhone: this.companyPhone.trim(),
      ownerFirstName: this.ownerFirstName.trim(),
      ownerLastName: this.ownerLastName.trim(),
      ownerEmail: this.ownerEmail.trim().toLowerCase(),
      password: this.password,
    });
  }
}
