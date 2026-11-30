import { WarmUpRepository } from "../WarmUpRepository/WarmUpRepository";
import { WarmUpSession } from "./WarmUpSession";

export class SessionService {
  constructor(private repository: WarmUpRepository) {}

  saveCompletedSession(session: WarmUpSession): void {
    this.repository.saveSession(session);
  }
}
