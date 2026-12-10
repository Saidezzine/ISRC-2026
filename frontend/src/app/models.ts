export interface Conference {
  acronym: string;
  name: string;
  tagline: string;
  host: string;
  date: string;
  dateLabel: string;
  venue: string;
  submissionUrl: string;
  about: string[];
  goals: string[];
}

export interface Status {
  today: string;
  phase: string;
  label: string;
  detail: string;
  next: DateItem | null;
}

export interface NewsItem {
  date: string;
  title: string;
  body: string;
}

export interface DateItem {
  date: string;
  label: string;
  milestone: string;
}
export interface DatesResponse {
  note: string;
  items: DateItem[];
}

export interface CallForPapers {
  intro: string;
  format: { requirement: string; rule: string; url?: string }[];
  structure: { section: string; purpose: string }[];
  guidelines: { title: string; text: string }[];
  checklist: string[];
  presenting: { intro: string; formats: { title: string; text: string }[]; note: string };
}

export interface ProgramSlot {
  time: string;
  title: string;
  type: string;
  description: string;
  room?: string;
}
export interface Program {
  published: boolean;
  date: string;
  dateLabel: string;
  publishTarget: string;
  intro: string;
  overview: { title: string; text: string }[];
  slots: ProgramSlot[];
}

export interface Team {
  slug: string;
  name: string;
  responsibilities: string[];
  members: { name: string; role?: string }[];
}
export interface Organization {
  advisors: { name: string; email: string }[];
  intro: string;
  teams: Team[];
}

export interface Policy {
  id: string;
  title: string;
  status: 'published' | 'in-preparation';
  intro: string;
  points: { title: string; text: string }[];
  listTitle?: string;
  list?: string[];
  note?: string;
}

export interface Contacts {
  email: string;
  advisors: { name: string; email: string }[];
}

export interface Phase {
  id: string;
  until: string | null;
  label: string;
  detail: string;
}
