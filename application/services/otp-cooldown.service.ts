/**
 * Pure resend-cooldown logic (no timers, no UI). The backend rate-limits OTP
 * resends to once per 60 seconds; the UI starts the cooldown after a send or a
 * `Throttled` error and polls {@link remainingSeconds} on its own tick.
 */
export class OtpCooldownService {
  private endsAt = 0

  constructor(private readonly durationMs = 60_000) {}

  /** Begin (or restart) the cooldown window. */
  start(): void {
    this.endsAt = Date.now() + this.durationMs
  }

  /** Whole seconds left before a resend is allowed (0 when elapsed). */
  remainingSeconds(): number {
    const remaining = this.endsAt - Date.now()
    return remaining > 0 ? Math.ceil(remaining / 1000) : 0
  }

  get isActive(): boolean {
    return this.remainingSeconds() > 0
  }
}
