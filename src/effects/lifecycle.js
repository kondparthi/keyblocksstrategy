/**
 * Runs a DOM-effects initialiser for the current route and returns a cleanup function.
 * While `run` executes synchronously, every addEventListener call is tied to an AbortController,
 * and timers / animation frames / observers are tracked — so navigating between routes
 * removes all listeners, stops all loops and disconnects all observers.
 */
export function lifecycle(run) {
  const ac = new AbortController();
  let alive = true;
  const timers = new Set(),
    intervals = new Set(),
    observers = [],
    cleanups = [];
  const life = {
    setInterval: (fn, ms) => {
      const id = window.setInterval(fn, ms);
      intervals.add(id);
      return id;
    },
    setTimeout: (fn, ms) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    },
    requestAnimationFrame: (cb) => (alive ? window.requestAnimationFrame(cb) : 0),
    IntersectionObserver: class extends window.IntersectionObserver {
      constructor(cb, opts) {
        super(cb, opts);
        observers.push(this);
      }
    },
    ResizeObserver: class extends window.ResizeObserver {
      constructor(cb) {
        super(cb);
        observers.push(this);
      }
    },
    onCleanup: (fn) => cleanups.push(fn),
    get alive() {
      return alive;
    },
  };
  const original = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, fn, opts) {
    const o =
      opts && typeof opts === 'object' ? { ...opts, signal: ac.signal } : { capture: !!opts, signal: ac.signal };
    return original.call(this, type, fn, o);
  };
  try {
    run(life);
  } catch (err) {
    console.error(err);
  } finally {
    EventTarget.prototype.addEventListener = original;
  }
  return () => {
    alive = false;
    ac.abort();
    intervals.forEach(clearInterval);
    timers.forEach(clearTimeout);
    observers.forEach((o) => o.disconnect());
    cleanups.forEach((fn) => {
      try {
        fn();
      } catch (e) {
        /* ignore */
      }
    });
  };
}
