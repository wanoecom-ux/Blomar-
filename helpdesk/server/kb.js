// Knowledge base search: simple keyword scoring, good enough for a few hundred articles.
import { db, parseJSON } from './db.js';

const STOP = new Set('a an the and or but to of in on for with my your our is are was were be it this that i you we they me can do does did have has not no yes at by from as so if'.split(' '));
const words = s => (s || '').toLowerCase().match(/[a-z0-9]+/g)?.filter(w => w.length > 2 && !STOP.has(w)) || [];

export function searchKnowledge(text, limit = 5) {
  const q = new Set(words(text));
  if (!q.size) return [];
  return db.prepare('SELECT * FROM knowledge').all()
    .map(a => {
      const title = words(a.title), body = words(a.body), tags = parseJSON(a.tags, []).map(t => t.toLowerCase());
      let score = 0;
      for (const w of q) { if (title.includes(w)) score += 3; if (tags.includes(w)) score += 3; score += Math.min(body.filter(x => x === w).length, 3); }
      return { ...a, score };
    })
    .filter(a => a.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
}

// Gaps: frequent ticket categories with no matching article.
export function knowledgeGaps() {
  const cats = db.prepare("SELECT category, COUNT(*) n FROM tickets WHERE category IS NOT NULL AND is_demo = 0 GROUP BY category ORDER BY n DESC").all();
  return cats.filter(c => searchKnowledge(c.category.replaceAll('_', ' '), 1).length === 0);
}
