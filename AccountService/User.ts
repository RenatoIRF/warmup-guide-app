import { WarmUpSession } from "../SessionService/WarmUpSession";

export class User {
  constructor(
    public userId: string,
    public email: string,
    public accountStatus: string
  ) {}

  viewHistory(): WarmUpSession[] {
    return [];
  }

  redeemCode(code: string): boolean {
    return code.length > 0;
  }
}
