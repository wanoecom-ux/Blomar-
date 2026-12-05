import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

/**
 * Holds the current number, persists it to disk so it survives restarts, and
 * lets long-poll requests wait until the value changes.
 */
export class NumberStore {
  constructor(statePath, initial = 0) {
    this.statePath = statePath;
    this.number = Math.trunc(initial) || 0;
    this.updatedAt = null;
    this.waiters = new Set();
  }

  async load() {
    try {
      const raw = await readFile(this.statePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Number.isFinite(parsed.number)) {
        this.number = Math.trunc(parsed.number);
        this.updatedAt = parsed.updatedAt ?? null;
      }
    } catch {
      // No state file yet — first run. Keep the initial value.
    }
    return this.number;
  }

  get() {
    return this.number;
  }

  async set(n) {
    const next = Math.trunc(Number(n));
    if (!Number.isFinite(next)) throw new Error('number must be a finite value');
    const changed = next !== this.number;
    this.number = next;
    this.updatedAt = new Date().toISOString();
    await this.#persist();
    if (changed) this.#notify();
    return this.number;
  }

  async #persist() {
    try {
      await mkdir(dirname(this.statePath), { recursive: true });
      await writeFile(
        this.statePath,
        JSON.stringify({ number: this.number, updatedAt: this.updatedAt }, null, 2),
      );
    } catch (e) {
      console.error('[store] could not persist number:', e.message);
    }
  }

  #notify() {
    for (const resolve of this.waiters) resolve(this.number);
    this.waiters.clear();
  }

  /** Resolve when the number changes, or after timeoutMs with the current value. */
  waitForChange(timeoutMs) {
    return new Promise((resolve) => {
      const done = (val) => {
        clearTimeout(timer);
        this.waiters.delete(done);
        resolve(val);
      };
      const timer = setTimeout(() => done(this.number), timeoutMs);
      this.waiters.add(done);
    });
  }
}
