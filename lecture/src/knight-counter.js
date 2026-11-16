/* Wspólny komponent, bez zależności od DOM; zegar można podmienić w testach. */
((root) => {
  class KnightClock {
    constructor(now = () => performance.now()) {
      this.now = now;
      this.elapsed = 0;
      this.since = null;
      this.active = false;
      this.started = false;
    }
    milliseconds() {
      return Math.min(2700000, this.elapsed + (this.since === null ? 0 : Math.max(0, this.now() - this.since)));
    }
    pause() {
      this.elapsed = this.milliseconds();
      this.since = null;
    }
    scope(active) {
      if (!active) this.pause();
      this.active = active;
    }
    start() {
      if (this.active && this.since === null && this.milliseconds() < 2700000) {
        this.started = true;
        this.since = this.now();
      }
    }
    activateOnce() {
      if (!this.started) this.start();
    }
    toggle() {
      if (!this.active) return;
      if (this.since === null) this.start(); else this.pause();
    }
    reset() {
      this.elapsed = 0;
      this.since = null;
      this.started = true;
    }
    snapshot() {
      const seconds = Math.floor(this.milliseconds() / 1000);
      if (seconds === 2700) this.pause();
      return { seconds, loss: Math.round(seconds * (460000000 / 2700)), running: this.since !== null };
    }
  }
  root.KnightClock = KnightClock;
})(globalThis);
