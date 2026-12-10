import { Component, inject } from '@angular/core';
import { ApiService } from '../api.service';
import { ApiError } from '../shared/api-error';
import { load } from '../shared/load';
import { PageHeader } from '../shared/page-header';

@Component({
  selector: 'app-policies',
  imports: [PageHeader, ApiError],
  template: `
    <app-page-header
      label="Policies"
      title="Policies"
      intro="How reviews work, how authors respond, how generative AI may be used, and how ISRC-2026 supports accessibility."
    />

    <div class="container-page grid gap-12 pt-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
      @if (policies.error()) {
        <div class="lg:col-span-2"><app-api-error /></div>
      }
      @if (policies.data(); as list) {
        <nav aria-label="Policies" class="lg:sticky lg:top-28 lg:self-start">
          <p class="label">On this page</p>
          <ul class="mt-4 grid gap-2 text-[0.9375rem] font-extrabold">
            @for (p of list; track p.id) {
              <li><a [href]="'#' + p.id" class="text-ink no-underline hover:underline">{{ p.title }}</a></li>
            }
          </ul>
        </nav>

        <div class="space-y-16">
          @for (p of list; track p.id) {
            <section [id]="p.id" class="scroll-mt-28" [attr.aria-labelledby]="p.id + '-h'">
              <div class="flex flex-wrap items-center gap-3">
                <h2 [id]="p.id + '-h'">{{ p.title }}</h2>
                @if (p.status === 'in-preparation') {
                  <span class="chip-outline">In preparation</span>
                }
              </div>
              <p class="mt-4 text-lg">{{ p.intro }}</p>

              @if (p.points.length) {
                <dl class="mt-6 border-t border-line">
                  @for (pt of p.points; track pt.title) {
                    <div class="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                      <dt class="font-extrabold">{{ pt.title }}</dt>
                      <dd>{{ pt.text }}</dd>
                    </div>
                  }
                </dl>
              }

              @if (p.list?.length) {
                <h3 class="mt-8 !text-xl">{{ p.listTitle }}</h3>
                <ul class="mt-3 border-t border-line">
                  @for (item of p.list; track item) {
                    <li class="border-b border-line py-3">{{ item }}</li>
                  }
                </ul>
              }

              @if (p.note) {
                <p class="card mt-6 border-mint bg-soft">{{ p.note }}</p>
              }
            </section>
          }
        </div>
      }
    </div>
  `,
})
export class Policies {
  protected readonly policies = load(inject(ApiService).policies());
}
