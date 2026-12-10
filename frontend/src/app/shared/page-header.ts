import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  template: `
    <section class="border-b border-line">
      <div class="container-page py-12 md:py-16">
        <p class="label">{{ label() }}</p>
        <h1 class="mt-6 max-w-4xl">{{ title() }}</h1>
        @if (intro()) {
          <p class="mt-6 max-w-3xl text-lg">{{ intro() }}</p>
        }
        <div class="brand-gradient mt-8 h-1 w-24" aria-hidden="true"></div>
      </div>
    </section>
  `,
})
export class PageHeader {
  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly intro = input<string>('');
}
