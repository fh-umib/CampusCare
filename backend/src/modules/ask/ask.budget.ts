/**
 * What the AI may spend in a month and in a day. Amounts are whole micro-euros (1 € = 1,000,000),
 * because one question costs a small part of a cent.
 */

export type Reservation = { month: string; day: string; amount: number };

export interface AskBudget {
  /** Sets the highest possible cost aside before the call. `undefined` means the limit is reached. */
  reserve(amount: number): Promise<Reservation | undefined>;
  /** Replaces the reserved amount with the real cost. Without it, the reserved amount counts as spent. */
  settle(reservation: Reservation, cost: number): Promise<void>;
}

const isAmount = (value: number) => Number.isSafeInteger(value) && value >= 0;

/**
 * Counts in memory, so it starts from zero when the server restarts. Good for tests and for trying
 * locally. A real provider needs a budget that is kept in the database.
 */
export class MemoryBudget implements AskBudget {
  private readonly spent = new Map<string, number>();

  constructor(
    private readonly limits: { monthly: number; daily: number },
    private readonly now: () => Date = () => new Date()
  ) {
    if (!isAmount(limits.monthly) || !isAmount(limits.daily)) throw new Error('Budget limits must be whole micro-euros.');
  }

  async reserve(amount: number) {
    // A wrong price must stop the call, not make it free.
    if (!isAmount(amount) || amount === 0) return undefined;
    const day = this.now().toISOString().slice(0, 10);
    const month = day.slice(0, 7);
    if (this.total(month) + amount > this.limits.monthly || this.total(day) + amount > this.limits.daily) return undefined;
    this.add(month, amount);
    this.add(day, amount);
    return { month, day, amount };
  }

  async settle({ month, day, amount }: Reservation, cost: number) {
    if (!isAmount(cost)) return;
    this.add(month, cost - amount);
    this.add(day, cost - amount);
  }

  /** Spent in a month ("2026-12") or on a day ("2026-12-30"), with what is still reserved. */
  total(period: string) {
    return this.spent.get(period) ?? 0;
  }

  private add(period: string, amount: number) {
    this.spent.set(period, this.total(period) + amount);
  }
}
