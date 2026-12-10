import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { ApiError } from '../shared/api-error';
import { load } from '../shared/load';
import { PageHeader } from '../shared/page-header';

@Component({
  selector: 'app-program',
  imports: [PageHeader, ApiError, RouterLink],
  template: `
    <app-page-header label="Programme" title="Programme" [intro]="program.data()?.dateLabel ?? ''" />

    <section class="container-page pt-12">
      @if (program.error()) {
        <app-api-error />
      }
      @if (program.data(); as p) {
        @if (!p.published) {
          <div class="card border-mint bg-soft" role="note">
            <span class="chip">Coming soon</span>
            <h2 class="mt-3 !text-2xl">The detailed programme is not yet available</h2>
            <p class="mt-2 max-w-3xl">{{ p.intro }} It is planned to be online by <strong>{{ p.publishTarget }}</strong>.</p>
          </div>

          <h2 class="mt-16">What to expect</h2>
          <div class="mt-6 grid gap-4 md:grid-cols-3">
            @for (o of p.overview; track o.title) {
              <article class="card">
                <h3 class="!text-xl">{{ o.title }}</h3>
                <p class="mt-2">{{ o.text }}</p>
              </article>
            }
          </div>
          <p class="mt-8">
            Looking to present? See the <a routerLink="/call-for-papers" fragment="presenting" class="font-bold text-violet underline">presentation formats</a>.
          </p>
        } @else {
          <h2>{{ p.dateLabel }}</h2>
          <ol class="mt-6 border-t border-line">
            @for (s of p.slots; track s.time + s.title) {
              <li class="grid gap-1 border-b border-line py-6 sm:grid-cols-[8rem_1fr_auto] sm:gap-6">
                <span class="font-extrabold">{{ s.time }}</span>
                <div>
                  <h3>{{ s.title }}</h3>
                  <p class="mt-1">{{ s.description }}</p>
                  @if (s.room) {
                    <p class="mt-1 text-sm font-bold text-muted">{{ s.room }}</p>
                  }
                </div>
                <span class="chip-outline justify-self-start capitalize sm:justify-self-end">{{ s.type }}</span>
              </li>
            }
          </ol>
        }
      }
    </section>
  `,
})
export class Program {
  protected readonly program = load(inject(ApiService).program());
}
