const express = require('express');
const db = require('../db');
const data = require('../data/conference');

const router = express.Router();

const TZ = 'Europe/Vienna';
const todayVienna = () => new Date().toLocaleDateString('en-CA', { timeZone: TZ });

/** Current phase + next milestone, derived from the dates in data/conference.js */
function computeStatus() {
  const today = todayVienna();
  const phase = data.phases.find((p) => p.until === null || today <= p.until);
  const next = data.dates.find((d) => d.date >= today) || null;

  let { label, detail } = phase;
  if (phase.id === 'programme' && data.program.published) {
    label = 'Programme available';
    detail = 'The final programme is online. See the programme page.';
  }
  return { today, phase: phase.id, label, detail, next };
}

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', database: db.isEnabled() ? 'connected' : 'not configured' });
});

router.get('/conference', (_req, res) => res.json(data.conference));
router.get('/status', (_req, res) => res.json(computeStatus()));
router.get('/news', (_req, res) => res.json(data.news));
router.get('/dates', (_req, res) => res.json({ note: data.datesNote, items: data.dates }));
router.get('/call-for-papers', (_req, res) => res.json(data.callForPapers));
router.get('/program', (_req, res) => res.json(data.program));
router.get('/organization', (_req, res) => res.json(data.organization));
router.get('/policies', (_req, res) => res.json(data.policies));
router.get('/contacts', (_req, res) => res.json(data.contacts));

// In-memory fallback when no database is configured
const memoryInbox = [];

router.post('/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  const clean = (v) => (typeof v === 'string' ? v.trim() : '');
  const n = clean(name);
  const e = clean(email);
  const m = clean(message);

  if (!n || !e || !m) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (n.length > 120 || e.length > 200 || m.length > 5000) {
    return res.status(400).json({ error: 'One of the fields is too long.' });
  }

  try {
    if (db.isEnabled()) {
      await db.query(
        'INSERT INTO contact_messages (name, email, message) VALUES ($1, $2, $3)',
        [n, e, m],
      );
    } else {
      memoryInbox.push({ name: n, email: e, message: m, createdAt: new Date().toISOString() });
    }
    console.log(`[contact] message from ${e}`);
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error('[contact]', err.message);
    res.status(500).json({ error: 'Could not save your message. Please try again later.' });
  }
});

module.exports = router;
