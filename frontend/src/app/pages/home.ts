import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { ApiError } from '../shared/api-error';
import { DatesTable } from '../shared/dates-table';
import { load } from '../shared/load';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ApiError, DatesTable],
  template: `
    <!-- Hero -->
    <section class="border-b border-line">
      <div class="container-page grid gap-12 py-12 md:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p class="label">ISRC-2026 / {{ conference.data()?.dateLabel ?? 'Wednesday, 3 February 2027' }}</p>
          <h1 class="mt-6">Interdisciplinary Student Research Conference</h1>
          <p class="mt-6 max-w-xl text-lg">
            {{ conference.data()?.tagline ?? 'Interdisciplinary computing and digital transformation.' }}
          </p>
          <div class="mt-10 flex flex-wrap gap-4">
            <a routerLink="/call-for-papers" class="btn btn-primary">Call for Papers</a>
            <a routerLink="/program" class="btn btn-secondary">Programme</a>
            @if (conference.data()?.submissionUrl) {
              <a [href]="conference.data()!.submissionUrl" target="_blank" rel="noopener" class="btn btn-accent">
                Submit on EasyChair<span class="sr-only"> (opens in a new tab)</span>
              </a>
            }
          </div>
          <div class="brand-gradient mt-12 h-1 w-24" aria-hidden="true"></div>
        </div>

        <!-- Key facts -->
        <dl class="card grid gap-4 border-ink">
          <div>
            <dt class="text-sm font-extrabold uppercase tracking-wider text-muted">Date</dt>
            <dd class="mt-1 font-bold">{{ conference.data()?.dateLabel ?? '–' }}</dd>
          </div>
          <div class="border-t border-line pt-4">
            <dt class="text-sm font-extrabold uppercase tracking-wider text-muted">Venue</dt>
            <dd class="mt-1 font-bold">{{ conference.data()?.venue || 'To be announced' }}</dd>
          </div>
          <div class="border-t border-line pt-4">
            <dt class="text-sm font-extrabold uppercase tracking-wider text-muted">Hosted by</dt>
            <dd class="mt-1 font-bold">{{ conference.data()?.host ?? 'IT:U' }}</dd>
          </div>
          <div class="border-t border-line pt-4">
            <dt class="text-sm font-extrabold uppercase tracking-wider text-muted">Submissions</dt>
            <dd class="mt-1 font-bold">Extended abstracts via EasyChair</dd>
          </div>
        </dl>
      </div>
    </section>

    @if (conference.error()) {
      <div class="container-page mt-12"><app-api-error /></div>
    }

    <!-- Now / next -->
    @if (status.data(); as st) {
      <section class="container-page pt-12" aria-label="Where we are">
        <div class="card flex flex-col gap-4 border-mint bg-soft md:flex-row md:items-center md:justify-between">
          <div>
            <span class="chip">Now</span>
            <h2 class="mt-3 !text-2xl">{{ st.label }}</h2>
            <p class="mt-1">{{ st.detail }}</p>
          </div>
          @if (st.next) {
            <div class="md:text-right">
              <p class="text-sm font-extrabold uppercase tracking-wider text-muted">Next milestone</p>
              <p class="mt-1 font-bold">{{ st.next.label }}</p>
              <p>{{ st.next.milestone }}</p>
            </div>
          }
        </div>
      </section>
    }

    <!-- News + dates -->
    <section class="container-page grid gap-12 pt-16 lg:grid-cols-2 lg:gap-16">
      <div aria-labelledby="news-h">
        <p class="label">News</p>
        <h2 id="news-h" class="mt-4">Announcements</h2>
        @if (news.error()) {
          <div class="mt-6"><app-api-error /></div>
        }
        @if (news.data(); as items) {
          <ul class="mt-8 border-t border-line">
            @for (n of items; track n.title) {
              <li class="border-b border-line py-5">
                <time class="text-sm font-extrabold text-muted" [attr.datetime]="n.date">{{ formatDate(n.date) }}</time>
                <h3 class="mt-1">{{ n.title }}</h3>
                <p class="mt-2">{{ n.body }}</p>
              </li>
            }
          </ul>
        }
      </div>

      <div aria-labelledby="dates-h">
        <p class="label">Important dates</p>
        <h2 id="dates-h" class="mt-4">Timeline</h2>
        @if (dates.error()) {
          <div class="mt-6"><app-api-error /></div>
        }
        @if (dates.data(); as d) {
          <div class="mt-8"><app-dates-table [items]="d.items" [note]="d.note" /></div>
        }
      </div>
    </section>

    <!-- About -->
    @if (conference.data(); as c) {
      <section class="container-page grid gap-8 pt-16 md:grid-cols-[1fr_2fr] md:gap-16" aria-labelledby="about-h">
        <div>
          <p class="label">About</p>
          <h2 id="about-h" class="mt-4">About ISRC-2026</h2>
        </div>
        <div class="space-y-4">
          @for (p of c.about; track p) {
            <p class="text-lg">{{ p }}</p>
          }
          <ul class="mt-6 grid gap-2 border-t border-line pt-6 sm:grid-cols-2">
            @for (g of c.goals; track g) {
              <li class="flex gap-3"><span class="mt-2 size-2 shrink-0 bg-mint" aria-hidden="true"></span>{{ g }}</li>
            }
          </ul>
        </div>
      </section>
    }

    <!-- Quick links -->
    <section class="container-page pt-16" aria-label="Quick links">
      <div class="grid gap-4 md:grid-cols-3">
        <a routerLink="/call-for-papers" class="card block text-ink no-underline hover:border-ink">
          <h3>Call for Papers</h3>
          <p class="mt-2">Format, structure and guidelines for your extended abstract.</p>
          <span class="mt-4 inline-block font-extrabold text-violet">Read the call →</span>
        </a>
        <a routerLink="/policies" class="card block text-ink no-underline hover:border-ink">
          <h3>Policies</h3>
          <p class="mt-2">Review, author response, generative AI and accessibility.</p>
          <span class="mt-4 inline-block font-extrabold text-violet">View policies →</span>
        </a>
        <a routerLink="/organization" class="card block text-ink no-underline hover:border-ink">
          <h3>Organization</h3>
          <p class="mt-2">The five student teams that run the conference.</p>
          <span class="mt-4 inline-block font-extrabold text-violet">Meet the teams →</span>
        </a>
      </div>
    </section>
  `,
})
export class Home {
  private readonly api = inject(ApiService);
  protected readonly conference = load(this.api.conference());
  protected readonly status = load(this.api.status());
  protected readonly news = load(this.api.news());
  protected readonly dates = load(this.api.dates());

  protected formatDate(iso: string) {
    return new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
}
