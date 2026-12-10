/**
 * Public content of the ISRC-2026 website.
 *
 * HOW THE SITE CHANGES AS THE CONFERENCE PROGRESSES
 *  - The status banner (phase) is derived automatically from the dates below.
 *  - Add announcements to `news` (newest first).
 *  - When the programme is ready: fill `program.slots` and set `program.published = true`.
 *  - Fill in `conference.venue`, `conference.submissionUrl` (EasyChair) and
 *    the `members` arrays in `organization.teams` as soon as they are known.
 */

const conference = {
  acronym: 'ISRC-2026',
  name: 'Interdisciplinary Student Research Conference',
  tagline: 'Interdisciplinary computing and digital transformation.',
  host: 'IT:U Interdisciplinary Transformation University Austria',
  date: '2027-02-03',
  dateLabel: 'Wednesday, 3 February 2027',
  venue: '', // e.g. 'IT:U, Linz' - shown as "To be announced" while empty
  submissionUrl: '', // paste the ISRC-2026 EasyChair link here
  about: [
    'ISRC-2026 is a student-organised scientific conference in which research teams from all specializations present and discuss their projects. Contributions are short publications (extended abstracts) that are peer-reviewed, revised in response to the reviews, and presented at the conference.',
    'The conference is organised entirely by students: they run the review process, put together the programme of presentations, panels and workshops, and compile the proceedings. Its aim is to bring perspectives from different fields into one conversation and to practise how research is communicated, reviewed and discussed across disciplines.',
  ],
  goals: [
    'Explain research across disciplines',
    'Present to an interdisciplinary audience',
    'Review constructively and learn from feedback',
    'Organise and take part in an academic conference',
  ],
};

/** Announcements, newest first. */
const news = [
  {
    date: '2026-12-10',
    title: 'The ISRC-2026 website is online',
    body: 'The call for papers, policies and organizer teams are available now. The programme will be published on this site as soon as it is ready.',
  },
];

/** Public milestones (all deadlines 23:59 CET, Europe/Vienna). */
const dates = [
  { date: '2026-12-07', label: '7 Dec 2026', milestone: 'Extended abstract submission deadline' },
  { date: '2026-12-14', label: '14 Dec 2026', milestone: 'Reviews due' },
  { date: '2027-01-10', label: '10 Jan 2027', milestone: 'Author responses due' },
  { date: '2027-01-24', label: '24 Jan 2027', milestone: 'Revised papers and A0 posters (PDF) due' },
  { date: '2027-01-31', label: '31 Jan 2027', milestone: 'Programme and proceedings published (target)' },
  { date: '2027-02-03', label: '3 Feb 2027', milestone: 'Conference day' },
];
const datesNote = 'All deadlines are 23:59 CET (Europe/Vienna) unless stated otherwise.';

/** Phases drive the status banner. `until` is the last day (inclusive) of the phase. */
const phases = [
  { id: 'cfp-open', until: '2026-12-07', label: 'Call for papers open', detail: 'Extended abstracts are due on 7 December 2026.' },
  { id: 'review', until: '2026-12-14', label: 'Peer review in progress', detail: 'Reviews are due on 14 December 2026.' },
  { id: 'response', until: '2027-01-10', label: 'Author response period', detail: 'Author responses are due on 10 January 2027.' },
  { id: 'revision', until: '2027-01-24', label: 'Revision period', detail: 'Revised papers and A0 posters are due on 24 January 2027.' },
  { id: 'programme', until: '2027-02-02', label: 'Programme and proceedings', detail: 'The final programme is published here by 31 January 2027.' },
  { id: 'conference', until: '2027-02-03', label: 'Conference day', detail: 'ISRC-2026 takes place today.' },
  { id: 'after', until: null, label: 'Conference concluded', detail: 'Thank you to everyone who contributed to ISRC-2026.' },
];

const callForPapers = {
  intro:
    'ISRC-2026 invites extended abstracts from student research teams of all specializations. An extended abstract is a short but complete description of a contribution: it states a problem, explains what the team plans to do, reports what it expects to find, and says what that means. One team member submits on behalf of the team and lists all authors.',
  format: [
    { requirement: 'Length', rule: 'Maximum 1,500 words. Everything except references counts, including the abstract and figure captions.' },
    { requirement: 'Pages', rule: 'At least 2 pages in the two-column template. References may continue onto extra pages.' },
    { requirement: 'Template', rule: 'ACL style files', url: 'https://github.com/acl-org/acl-style-files' },
    { requirement: 'Formatting guide', rule: 'ACL formatting guidelines', url: 'https://github.com/acl-org/acl-style-files/blob/master/formatting.md' },
    { requirement: 'Submission', rule: 'Via EasyChair, by one author on behalf of the team.' },
    { requirement: 'Review model', rule: 'Single-anonymised: reviewers know the authors; authors do not learn who reviewed their paper.' },
  ],
  structure: [
    { section: 'Abstract', purpose: 'A short summary of the whole contribution.' },
    { section: 'Introduction', purpose: 'The problem, why it matters, how you address it, and your expected contribution.' },
    { section: 'Background / Related Work', purpose: 'How the work is situated in ongoing academic conversations.' },
    { section: 'Approach / Method', purpose: 'The approach and method, and how validity is ensured.' },
    { section: 'Expected Results / Contribution', purpose: 'What you expect to find and create.' },
    { section: 'Discussion / Conclusion', purpose: 'What the results mean, open questions, and relevance to other fields.' },
    { section: 'Limitations', purpose: 'The limitations of your approach.' },
  ],
  guidelines: [
    { title: 'Lead with the problem', text: 'Say what problem you address, why it matters and who is affected.' },
    { title: 'State your contribution early', text: 'By the end of the introduction a reader should know what you did and what you found.' },
    { title: 'Define technical terms', text: 'Define terms at first use and spell out every acronym once.' },
    { title: 'Give intuition early', text: 'Leave out details that only specialists need.' },
    { title: 'Write self-explanatory figures', text: 'Each caption should say what the reader should notice.' },
    { title: 'Interpret every key result', text: 'After each important number, say what it means.' },
    { title: 'Connect to other fields', text: 'Link your work to other disciplines where you can.' },
  ],
  checklist: [
    'At most 1,500 words, references excluded',
    'At least 2 pages in the unchanged ACL template',
    'The first paragraph states the problem and why it matters',
    'The contribution is stated by the end of the introduction',
    'Every technical term is defined and every caption says what to notice',
    'A reader from another specialization can say what you did and why it matters',
    'All authors are listed and any use of generative AI is disclosed',
  ],
  presenting: {
    intro:
      'Accepted work is presented on conference day in one or more of the following formats. Every team member takes part, including in the poster session.',
    formats: [
      { title: 'Oral presentation', text: 'One or two team members present the work in about 7 minutes, with slides.' },
      { title: 'A0 poster', text: 'Portrait or landscape, based on the final paper, and understandable to a visitor from another specialization at a glance.' },
      { title: 'Panel', text: 'A moderated discussion that develops a shared question. Teams propose themes together.' },
      { title: 'Workshop', text: 'A structured activity in which the audience participates.' },
    ],
    note: 'Approximately three panels or workshops are planned, depending on the final number of teams. The Program & Review team coordinates scheduling.',
  },
};

const program = {
  published: false,
  date: '2027-02-03',
  dateLabel: 'Wednesday, 3 February 2027',
  publishTarget: '31 January 2027',
  intro:
    'The conference day combines oral presentations, a poster session, and panels and workshops. The detailed programme will be published here once the accepted contributions and sessions are confirmed.',
  /** Sessions overview shown while the detailed schedule is not yet available */
  overview: [
    { title: 'Oral presentations', text: 'Short talks of about 7 minutes by every contributing team.' },
    { title: 'Poster session', text: 'Every team presents an A0 poster and discusses it with visitors.' },
    { title: 'Panels and workshops', text: 'Approximately three thematic panels or participatory workshops.' },
  ],
  /** Fill when published: { time: '09:30', title: '...', type: 'talks', description: '...', room: '...' } */
  slots: [],
};

const organization = {
  advisors: [
    { name: 'Gabriel Grill', email: 'gabriel.grill@it-u.at' },
    { name: 'Hsuvas Borkakoty', email: 'hsuvas.borkakoty@it-u.at' },
  ],
  intro:
    'ISRC-2026 is organised by students in five teams. Each team has a coordinator, a deputy and named task owners.',
  teams: [
    {
      slug: 'communications',
      name: 'Communications & Audience Engagement',
      responsibilities: ['Announcements and invitations', 'Internal updates', 'Fair participation and polls', 'Audience questions and feedback (Q&A)'],
      members: [],
    },
    {
      slug: 'logistics',
      name: 'Logistics & Operations',
      responsibilities: ['Room, AV and run sheet', 'Signage and timekeeping', 'Print / display and backups', 'Transition procedures'],
      members: [],
    },
    {
      slug: 'accessibility',
      name: 'Accessibility & Inclusion',
      responsibilities: ['Accessibility guidelines', 'Readability and accessibility checks for website, PDFs, slides and space', 'Inclusive moderation', 'Alternative ways to participate'],
      members: [],
    },
    {
      slug: 'documentation',
      name: 'Documentation, Design & Proceedings',
      responsibilities: ['Website and visual identity', 'Templates', 'Photo and recording consent', 'Proceedings: collection, consistency and recap'],
      members: [],
    },
    {
      slug: 'program',
      name: 'Program, Review & Session Chairs',
      responsibilities: ['Review allocation and conflicts of interest', 'Review form and workflow', 'Panel coordination', 'Schedule and chairing'],
      members: [],
    },
  ],
};

const policies = [
  {
    id: 'reviews',
    title: 'Review policy',
    status: 'published',
    intro:
      'Every submission is peer-reviewed by conference participants. Reviews are meant to help authors improve their work.',
    points: [
      { title: 'Single-anonymised', text: 'Reviewers know the authors. The identities of reviewers are not disclosed to authors.' },
      { title: 'Individual reviews', text: 'Each review is written individually. The Program & Review team assigns papers and ensures that every paper receives at least one review from a different specialization.' },
      { title: 'Conflicts of interest', text: 'Nobody reviews the work of their own team.' },
      { title: 'Your own judgment', text: 'Generative AI must not be used for tasks that involve judgment, including writing reviews.' },
    ],
    listTitle: 'A review contains',
    list: [
      'Summary: the paper’s contribution in 2–3 sentences, in the reviewer’s own words',
      'Strengths: what works well',
      'Weaknesses: ranked, most important first, without listing every small issue',
      'Suggested changes: a concrete fix for each problem, with the reason it would help',
    ],
  },
  {
    id: 'author-response',
    title: 'Author response',
    status: 'published',
    intro:
      'After the reviews, each team submits one written response to all reviews of its paper.',
    points: [
      { title: 'Correct and commit', text: 'Correct factual misunderstandings and list the changes the team will make.' },
      { title: 'Explain', text: 'Explain any suggestion the team will not adopt.' },
      { title: 'Quote the reviews', text: 'Quote the relevant passages from the reviews directly and give the response below each quote.' },
      { title: 'Format', text: 'The response lists the names of all team members and is at least 200 words long, including quotes.' },
    ],
  },
  {
    id: 'generative-ai',
    title: 'Generative AI policy',
    status: 'published',
    intro:
      'Authors are encouraged not to generate the text of their paper. Generative AI tools may be used as aids when creating the paper, poster and presentation, provided their use is disclosed.',
    points: [
      { title: 'Disclose', text: 'Add a short statement at the end of the paper naming each tool and what it was used for.' },
      { title: 'Stay responsible', text: 'Authors remain fully responsible for everything they submit, including the accuracy of claims and the existence of every reference.' },
      { title: 'No AI for judgment', text: 'Do not use generative AI for tasks that involve judgment, including reviews and the interpretation or discussion in a paper.' },
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility and inclusion',
    status: 'in-preparation',
    intro:
      'ISRC-2026 aims to be accessible to everyone who wants to take part, as speaker, author or audience.',
    points: [
      { title: 'Accessible materials', text: 'The Accessibility & Inclusion team checks the readability and accessibility of the website, PDFs, slides and the venue.' },
      { title: 'Inclusive moderation', text: 'Sessions are moderated so that everyone can take part.' },
      { title: 'Alternative participation', text: 'Alternative ways to participate are offered where needed. If you need an accommodation, contact the organizers.' },
    ],
    note: 'Detailed accessibility guidelines will be published here before the conference.',
  },
  {
    id: 'recording',
    title: 'Photography and recording',
    status: 'in-preparation',
    intro: 'Consent procedures for photos and recordings at the conference are being prepared by the Documentation team.',
    points: [],
    note: 'The procedure will be published here before the conference.',
  },
];

const contacts = {
  email: 'gabriel.grill@it-u.at',
  advisors: organization.advisors,
};

module.exports = {
  conference,
  news,
  dates,
  datesNote,
  phases,
  callForPapers,
  program,
  organization,
  policies,
  contacts,
};
