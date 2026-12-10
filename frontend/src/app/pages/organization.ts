import { Component, inject } from '@angular/core';
import { ApiService } from '../api.service';
import { ApiError } from '../shared/api-error';
import { load } from '../shared/load';
import { PageHeader } from '../shared/page-header';

@Component({
  selector: 'app-organization',
  imports: [PageHeader, ApiError],
  template: `
    <app-page-header label="Organization" title="Organization" [intro]="org.data()?.intro ?? ''" />

    <section class="container-page pt-12">
      @if (org.error()) {
        <app-api-error />
      }
      @if (org.data(); as o) {
        <h2>Faculty advisors</h2>
        <ul class="mt-6 grid gap-4 sm:grid-cols-2">
          @for (a of o.advisors; track a.email) {
            <li class="card">
              <p class="text-lg font-extrabold">{{ a.name }}</p>
              <a [href]="'mailto:' + a.email" class="font-bold text-violet underline">{{ a.email }}</a>
            </li>
          }
        </ul>

        <h2 class="mt-16">Organizer teams</h2>
        <div class="mt-6 grid gap-4 md:grid-cols-2">
          @for (t of o.teams; track t.slug; let i = $index) {
            <article class="card flex flex-col" [attr.aria-labelledby]="'team-' + t.slug">
              <span class="text-sm font-extrabold text-violet">0{{ i + 1 }}</span>
              <h3 [id]="'team-' + t.slug" class="mt-2">{{ t.name }}</h3>

              <p class="mt-4 text-sm font-extrabold uppercase tracking-wider text-muted">Responsibilities</p>
              <ul class="mt-2 border-t border-line">
                @for (r of t.responsibilities; track r) {
                  <li class="border-b border-line py-2">{{ r }}</li>
                }
              </ul>

              <p class="mt-4 text-sm font-extrabold uppercase tracking-wider text-muted">Team</p>
              @if (t.members.length) {
                <ul class="mt-2">
                  @for (m of t.members; track m.name) {
                    <li><span class="font-bold">{{ m.name }}</span>@if (m.role) { <span class="text-muted"> · {{ m.role }}</span> }</li>
                  }
                </ul>
              } @else {
                <p class="mt-2 text-muted">Members to be announced.</p>
              }
            </article>
          }
        </div>
      }
    </section>
  `,
})
export class Organization {
  protected readonly org = load(inject(ApiService).organization());
}
