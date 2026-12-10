import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { ApiError } from '../shared/api-error';
import { DatesTable } from '../shared/dates-table';
import { load } from '../shared/load';
import { PageHeader } from '../shared/page-header';

@Component({
  selector: 'app-call-for-papers',
  imports: [PageHeader, ApiError, DatesTable, RouterLink],
  template: `
    <app-page-header
      label="Call for Papers"
      title="Call for Papers"
      intro="ISRC-2026 invites extended abstracts from student research teams of all specializations."
    />

    @if (cfp.error()) {
      <div class="container-page mt-12"><app-api-error /></div>
    }

    @if (cfp.data(); as c) {
      <div class="container-page grid gap-12 pt-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <!-- On this page -->
        <nav aria-label="On this page" class="lg:sticky lg:top-28 lg:self-start">
          <p class="label">On this page</p>
          <ul class="mt-4 grid gap-2 font-extrabold text-[0.9375rem]">
            <li><a href="#submission" class="text-ink no-underline hover:underline">Submission</a></li>
            <li><a href="#dates" class="text-ink no-underline hover:underline">Important dates</a></li>
            <li><a href="#format" class="text-ink no-underline hover:underline">Format</a></li>
            <li><a href="#structure" class="text-ink no-underline hover:underline">Structure</a></li>
            <li><a href="#guidelines" class="text-ink no-underline hover:underline">Author guidelines</a></li>
            <li><a href="#checklist" class="text-ink no-underline hover:underline">Checklist</a></li>
            <li><a href="#presenting" class="text-ink no-underline hover:underline">Presenting</a></li>
          </ul>
        </nav>

        <div class="space-y-16">
          <section id="submission" class="scroll-mt-28">
            <h2>Submission</h2>
            <p class="mt-4 text-lg">{{ c.intro }}</p>
            <div class="card mt-6 border-ink">
              <p class="font-extrabold">Submit via EasyChair</p>
              @if (conference.data()?.submissionUrl) {
                <a [href]="conference.data()!.submissionUrl" target="_blank" rel="noopener" class="btn btn-accent mt-4">
                  Open EasyChair<span class="sr-only"> (opens in a new tab)</span>
                </a>
              } @else {
                <p class="mt-2">The EasyChair submission link will be published here.</p>
              }
            </div>
          </section>

          <section id="dates" class="scroll-mt-28">
            <h2>Important dates</h2>
            @if (dates.data(); as d) {
              <div class="mt-6"><app-dates-table [items]="d.items" [note]="d.note" /></div>
            }
          </section>

          <section id="format" class="scroll-mt-28">
            <h2>Format</h2>
            <dl class="mt-6 border-t border-line">
              @for (f of c.format; track f.requirement) {
                <div class="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt class="font-extrabold">{{ f.requirement }}</dt>
                  <dd>
                    @if (f.url) {
                      <a [href]="f.url" target="_blank" rel="noopener" class="font-bold text-violet underline">{{ f.rule }}<span class="sr-only"> (opens in a new tab)</span></a>
                    } @else {
                      {{ f.rule }}
                    }
                  </dd>
                </div>
              }
            </dl>
          </section>

          <section id="structure" class="scroll-mt-28">
            <h2>Suggested structure</h2>
            <ol class="mt-6 border-t border-line">
              @for (s of c.structure; track s.section; let i = $index) {
                <li class="grid gap-1 border-b border-line py-4 sm:grid-cols-[2.5rem_15rem_1fr] sm:gap-6">
                  <span class="font-extrabold text-violet">{{ i + 1 }}</span>
                  <span class="font-extrabold">{{ s.section }}</span>
                  <span>{{ s.purpose }}</span>
                </li>
              }
            </ol>
          </section>

          <section id="guidelines" class="scroll-mt-28">
            <h2>Author guidelines</h2>
            <p class="mt-4">Your readers come from other specializations. These rules help them follow your work.</p>
            <ol class="mt-6 grid gap-4 sm:grid-cols-2">
              @for (t of c.guidelines; track t.title; let i = $index) {
                <li class="card">
                  <span class="text-sm font-extrabold text-violet">0{{ i + 1 }}</span>
                  <h3 class="mt-2 !text-xl">{{ t.title }}</h3>
                  <p class="mt-2">{{ t.text }}</p>
                </li>
              }
            </ol>
            <p class="mt-6">
              Please read the <a routerLink="/policies" fragment="generative-ai" class="font-bold text-violet underline">generative AI policy</a>
              and the <a routerLink="/policies" fragment="reviews" class="font-bold text-violet underline">review policy</a> before you submit.
            </p>
          </section>

          <section id="checklist" class="scroll-mt-28">
            <h2>Checklist</h2>
            <ul class="mt-6 border-t border-line">
              @for (item of c.checklist; track item) {
                <li class="flex gap-4 border-b border-line py-4">
                  <span class="mt-1.5 inline-block size-4 shrink-0 border-2 border-ink" aria-hidden="true"></span>
                  <span>{{ item }}</span>
                </li>
              }
            </ul>
          </section>

          <section id="presenting" class="scroll-mt-28">
            <h2>Presenting at the conference</h2>
            <p class="mt-4">{{ c.presenting.intro }}</p>
            <div class="mt-6 grid gap-4 sm:grid-cols-2">
              @for (f of c.presenting.formats; track f.title) {
                <article class="card">
                  <h3 class="!text-xl">{{ f.title }}</h3>
                  <p class="mt-2">{{ f.text }}</p>
                </article>
              }
            </div>
            <p class="mt-6 text-muted">{{ c.presenting.note }}</p>
          </section>
        </div>
      </div>
    }
  `,
})
export class CallForPapers {
  private readonly api = inject(ApiService);
  protected readonly cfp = load(this.api.callForPapers());
  protected readonly dates = load(this.api.dates());
  protected readonly conference = load(this.api.conference());
}
