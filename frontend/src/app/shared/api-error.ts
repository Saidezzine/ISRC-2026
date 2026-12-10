import { Component } from '@angular/core';

@Component({
  selector: 'app-api-error',
  template: `
    <div class="card border-coral" role="alert">
      <h3>Content could not be loaded</h3>
      <p class="mt-2">
        Please reload the page. When running locally with <code class="font-bold">npm start</code>, make sure the backend is running on
        <code class="font-bold">http://localhost:3000</code> (<code class="font-bold">npm start</code> in
        <code class="font-bold">backend/</code>).
      </p>
    </div>
  `,
})
export class ApiError {}
