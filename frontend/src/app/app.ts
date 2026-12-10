import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { ApiService } from './api.service';
import { load } from './shared/load';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <a href="#main" class="skip-link">Skip to content</a>
    <div class="brand-gradient h-2" aria-hidden="true"></div>

    <header class="sticky top-0 z-30 border-b border-line bg-white">
      <div class="container-page flex items-center justify-between gap-6 py-2">
        <a routerLink="/" aria-label="ISRC-2026 – home" class="shrink-0">
          <img src="images/isrc-2026-logo.jpg" alt="ISRC-2026" width="568" height="189" class="h-12 w-auto sm:h-14" />
        </a>

        <nav aria-label="Main" class="hidden lg:block">
          <ul class="flex items-center gap-8">
            @for (item of nav; track item.path) {
              <li>
                <a
                  [routerLink]="item.path"
                  routerLinkActive="border-ink"
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="{ exact: true }"
                  class="border-b-2 border-transparent py-2 text-[0.9375rem] font-extrabold text-ink no-underline hover:border-mint"
                  >{{ item.label }}</a
                >
              </li>
            }
          </ul>
        </nav>

        <button
          type="button"
          class="btn btn-secondary !min-h-11 !px-4 !py-2 lg:hidden"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-nav"
          (click)="menuOpen.set(!menuOpen())"
        >
          {{ menuOpen() ? 'Close' : 'Menu' }}
        </button>
      </div>

      @if (menuOpen()) {
        <nav id="mobile-nav" aria-label="Main" class="border-t border-line bg-white lg:hidden">
          <ul class="container-page py-2">
            @for (item of nav; track item.path) {
              <li class="border-b border-line last:border-b-0">
                <a
                  [routerLink]="item.path"
                  routerLinkActive="text-violet"
                  ariaCurrentWhenActive="page"
                  [routerLinkActiveOptions]="{ exact: true }"
                  class="block py-4 text-base font-extrabold text-ink no-underline"
                  >{{ item.label }}</a
                >
              </li>
            }
          </ul>
        </nav>
      }
    </header>

    @if (status.data(); as st) {
      <div class="border-b border-line bg-soft" role="region" aria-label="Conference status">
        <p class="container-page flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-sm">
          <span class="chip">{{ st.label }}</span>
          <span class="font-bold">{{ st.detail }}</span>
        </p>
      </div>
    }

    <main id="main" tabindex="-1" class="min-h-[60vh] outline-none">
      <router-outlet />
    </main>

    <footer class="mt-16 border-t border-line">
      <div class="brand-gradient h-1" aria-hidden="true"></div>
      <div class="container-page grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p class="text-lg font-extrabold">ISRC-2026</p>
          <p class="mt-1">Interdisciplinary Student Research Conference</p>
          <p class="mt-1 text-muted">Wednesday, 3 February 2027</p>
          <p class="mt-1 text-muted">Hosted by IT:U Interdisciplinary Transformation University Austria</p>
        </div>
        <nav aria-label="Footer">
          <ul class="grid gap-2 text-[0.9375rem] font-extrabold">
            @for (item of nav; track item.path) {
              <li><a [routerLink]="item.path" class="text-ink no-underline hover:underline">{{ item.label }}</a></li>
            }
          </ul>
        </nav>
        <p class="text-muted">
          A student-organised conference. Questions? <a routerLink="/contact" class="font-bold text-ink underline">Contact the organizers</a>.
        </p>
      </div>
    </footer>
  `,
})
export class App {
  protected readonly menuOpen = signal(false);
  protected readonly status = load(inject(ApiService).status());

  protected readonly nav = [
    { path: '/', label: 'Home' },
    { path: '/call-for-papers', label: 'Call for Papers' },
    { path: '/program', label: 'Programme' },
    { path: '/organization', label: 'Organization' },
    { path: '/policies', label: 'Policies' },
    { path: '/contact', label: 'Contact' },
  ];

  constructor(router: Router) {
    router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.menuOpen.set(false));
  }
}
