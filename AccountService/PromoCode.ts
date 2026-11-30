export class PromoCode {
  constructor(
    public code: string,
    public expiresAt: Date,
    public isActive: boolean
  ) {}

  validate(): boolean {
    return this.isActive && this.expiresAt > new Date();
  }
}
