import { isDevMode } from '@angular/core';

/** Base URL of the Express backend (used by `ng serve` during local development). */
export const API_URL = 'http://localhost:3000/api';

/**
 * Production builds are fully static: content is read from /data/*.json
 * (generated from backend/src/data/conference.js) and no backend is needed.
 * `npm start` (development mode) still talks to the Express API.
 */
export const STATIC_MODE = !isDevMode();
