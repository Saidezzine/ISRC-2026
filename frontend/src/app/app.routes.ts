import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'ISRC-2026 · Interdisciplinary Student Research Conference', loadComponent: () => import('./pages/home').then((m) => m.Home) },
  { path: 'call-for-papers', title: 'Call for Papers · ISRC-2026', loadComponent: () => import('./pages/call-for-papers').then((m) => m.CallForPapers) },
  { path: 'program', title: 'Programme · ISRC-2026', loadComponent: () => import('./pages/program').then((m) => m.Program) },
  { path: 'organization', title: 'Organization · ISRC-2026', loadComponent: () => import('./pages/organization').then((m) => m.Organization) },
  { path: 'policies', title: 'Policies · ISRC-2026', loadComponent: () => import('./pages/policies').then((m) => m.Policies) },
  { path: 'contact', title: 'Contact · ISRC-2026', loadComponent: () => import('./pages/contact').then((m) => m.Contact) },
  { path: '**', title: 'Page not found · ISRC-2026', loadComponent: () => import('./pages/not-found').then((m) => m.NotFound) },
];
