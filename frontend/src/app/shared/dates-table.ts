import { Component, computed, input } from '@angular/core';
import { DateItem } from '../models';

@Component({
  selector: 'app-dates-table',
  template: `
    <ol class="border-t border-line">
      @for (item of items(); track item.milestone) {
        <li
          class="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr_auto] sm:items-center sm:gap-6"
          [class.text-muted]="item.date < today"
          [attr.aria-current]="item === next() ? 'step' : null"
        >
          <span class="font-extrabold" [class.text-ink]="item === next()">{{ item.label }}</span>
          <span>{{ item.milestone }}</span>
          <span class="justify-self-start sm:justify-self-end">
            @if (item === next()) {
              <span class="chip">Next</span>
            } @else if (item.date < today) {
              <span class="chip-outline">Done</span>
            }
          </span>
        </li>
      }
    </ol>
    @if (note()) {
      <p class="mt-4 text-muted">{{ note() }}</p>
    }
  `,
})
export class DatesTable {
  readonly items = input.required<DateItem[]>();
  readonly note = input<string>('');

  protected readonly today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Vienna' });
  protected readonly next = computed(() => this.items().find((i) => i.date >= this.today) ?? null);
}
