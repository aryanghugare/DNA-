import "server-only";

/** Simple fixed-window in-memory limiter. Good enough for a single-instance deployment. */
const buckets = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (bucket.count >= limit) return false;
  bucket.count++;
  return true;
}

/** Failure-only limiter for logins: wrong attempts count, a successful login clears the count. */
export function isLockedOut(key: string, limit: number) {
  const bucket = buckets.get(key);
  return !!bucket && bucket.reset >= Date.now() && bucket.count >= limit;
}

export function recordFailure(key: string, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) buckets.set(key, { count: 1, reset: now + windowMs });
  else bucket.count++;
}

export function clearFailures(key: string) {
  buckets.delete(key);
}
