import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../shared/page-header';

@Component({
  selector: 'app-not-found',
  imports: [PageHeader, RouterLink],
  template: `
    <app-page-header label="404" title="Page not found" intro="The page you are looking for does not exist." />
    <section class="container-page pt-12">
      <a routerLink="/" class="btn btn-primary">Back to home</a>
    </section>
  `,
})
export class NotFound {}
