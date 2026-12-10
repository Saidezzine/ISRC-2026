import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../api.service';
import { STATIC_MODE } from '../config';
import { ApiError } from '../shared/api-error';
import { load } from '../shared/load';
import { PageHeader } from '../shared/page-header';

@Component({
  selector: 'app-contact',
  imports: [PageHeader, ReactiveFormsModule, ApiError],
  template: `
    <app-page-header
      label="Contact"
      title="Contact"
      intro="Questions about the conference, the call for papers, accessibility or the review process? Get in touch."
    />

    <section class="container-page grid gap-12 pt-16 md:grid-cols-[1fr_1.4fr] md:gap-16">
      <div>
        <p class="label">Email</p>
        <h2 class="mt-4">Faculty advisors</h2>
        @if (contacts.error()) {
          <div class="mt-6"><app-api-error /></div>
        }
        @if (contacts.data(); as c) {
          <ul class="mt-6 border-t border-line">
            @for (p of c.advisors; track p.email) {
              <li class="border-b border-line py-4">
                <p class="font-extrabold">{{ p.name }}</p>
                <a [href]="'mailto:' + p.email" class="font-bold text-violet underline">{{ p.email }}</a>
              </li>
            }
          </ul>
        }
      </div>

      <div>
        <p class="label">Message</p>
        <h2 class="mt-4">Send us a message</h2>

        @if (status() === 'sent') {
          <div class="card mt-6 border-accent" role="status">
            <h3>{{ staticMode ? 'Almost done!' : 'Thank you!' }}</h3>
            @if (staticMode) {
              <p class="mt-2">Your email app should have opened with the message ready to send. If it did not, write to one of the addresses on this page.</p>
            } @else {
              <p class="mt-2">Your message has been sent to the organising team.</p>
            }
            <button type="button" class="btn btn-secondary mt-4" (click)="reset()">Send another message</button>
          </div>
        } @else {
          <form class="mt-6 grid gap-6" [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div>
              <label for="name" class="mb-2 block font-extrabold">Name</label>
              <input id="name" type="text" formControlName="name" autocomplete="name" class="field"
                [attr.aria-invalid]="invalid('name')" [attr.aria-describedby]="invalid('name') ? 'name-err' : null" />
              @if (invalid('name')) {
                <p id="name-err" class="mt-1 text-sm font-bold text-[#b4452b]">Please enter your name.</p>
              }
            </div>
            <div>
              <label for="email" class="mb-2 block font-extrabold">Email</label>
              <input id="email" type="email" formControlName="email" autocomplete="email" class="field"
                [attr.aria-invalid]="invalid('email')" [attr.aria-describedby]="invalid('email') ? 'email-err' : null" />
              @if (invalid('email')) {
                <p id="email-err" class="mt-1 text-sm font-bold text-[#b4452b]">Please enter a valid email address.</p>
              }
            </div>
            <div>
              <label for="message" class="mb-2 block font-extrabold">Message</label>
              <textarea id="message" rows="6" formControlName="message" class="field"
                [attr.aria-invalid]="invalid('message')" [attr.aria-describedby]="invalid('message') ? 'message-err' : null"></textarea>
              @if (invalid('message')) {
                <p id="message-err" class="mt-1 text-sm font-bold text-[#b4452b]">Please write a message.</p>
              }
            </div>

            @if (status() === 'error') {
              <p class="font-bold text-[#b4452b]" role="alert">{{ errorText() }}</p>
            }

            <div>
              <button type="submit" class="btn btn-primary" [disabled]="status() === 'sending'">
                {{ status() === 'sending' ? 'Sending…' : 'Send message' }}
              </button>
            </div>
          </form>
        }
      </div>
    </section>
  `,
})
export class Contact {
  private readonly api = inject(ApiService);
  private readonly fb = inject(FormBuilder);

  protected readonly contacts = load(this.api.contacts());
  protected readonly staticMode = STATIC_MODE;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  protected readonly errorText = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(200)]],
    message: ['', [Validators.required, Validators.maxLength(5000)]],
  });

  protected invalid(name: 'name' | 'email' | 'message') {
    const c = this.form.controls[name];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    // Static deployment (no backend): hand the message over to the visitor's email app.
    if (STATIC_MODE) {
      const v = this.form.getRawValue();
      const to = (this.contacts.data()?.advisors ?? []).map((a) => a.email).join(',');
      const subject = encodeURIComponent(`ISRC-2026 enquiry from ${v.name}`);
      const body = encodeURIComponent(`${v.message}\n\n${v.name} <${v.email}>`);
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
      this.status.set('sent');
      return;
    }

    this.status.set('sending');
    this.api.sendContact(this.form.getRawValue()).subscribe({
      next: () => {
        this.status.set('sent');
        this.form.reset();
      },
      error: (err) => {
        this.errorText.set(err?.error?.error ?? 'Could not send your message. Is the backend running?');
        this.status.set('error');
      },
    });
  }

  protected reset() {
    this.status.set('idle');
  }
}
