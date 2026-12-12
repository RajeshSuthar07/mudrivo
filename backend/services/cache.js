// Tiny in-memory cache with a time-to-live. Good enough for one server instance.
// On serverless platforms each instance has its own cache, which is fine here.
export class TtlCache {
  constructor(ttlSeconds) {
    this.ttlMs = ttlSeconds * 1000;
    this.store = new Map();
  }

  get(key) {
    const hit = this.store.get(key);
    if (!hit) return undefined;
    if (Date.now() > hit.expires) {
      this.store.delete(key);
      return undefined;
    }
    return hit.value;
  }

  set(key, value) {
    if (this.store.size > 500) this.store.clear(); // simple safety valve
    this.store.set(key, { value, expires: Date.now() + this.ttlMs });
  }
}
