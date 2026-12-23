import { Injectable } from "@nestjs/common";

export class LockedException extends Error {
  constructor(public readonly retryAfterSeconds: number) {
    super("ACCOUNT_LOCKED");
  }
}

@Injectable()
export class LoginAttemptService {
  private readonly store = new Map<
    string,
    { fails: number; lockedUntil: number }
  >();

  assertNotLocked(username: string) {
    const e = this.store.get(username);

    if (e && e.lockedUntil > Date.now()) {
      throw new LockedException(Math.ceil((e.lockedUntil - Date.now()) / 1000));
    }
  }

  recordFailure(username: string) {
    const e = this.store.get(username) ?? { fails: 0, lockedUntil: 0 };

    e.fails += 1;

    if (e.fails % 5 === 0) {
      e.lockedUntil = Date.now() + (e.fails >= 10 ? 30 * 60_000 : 5 * 60_000);
    }

    this.store.set(username, e);
  }

  recordSuccess(username: string) {
    this.store.delete(username);
  }
}
