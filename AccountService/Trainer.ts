import { User } from "./User";

export class Trainer extends User {
  constructor(
    userId: string,
    email: string,
    accountStatus: string,
    public trainerId: string
  ) {
    super(userId, email, accountStatus);
  }

  generateShareLink(routineId: string): string {
    return `https://warmup.example/routine/${routineId}`;
  }
}
