import { Exercise } from "./Exercise";
import { WarmUpSession } from "../SessionService/WarmUpSession";

export class WarmUpRoutine {
  constructor(
    public routineId: string,
    public title: string,
    public exercises: Exercise[]
  ) {}

  startSession(userId: string): WarmUpSession {
    return new WarmUpSession(
      Date.now().toString(),
      "IN_PROGRESS",
      null,
      0,
      this.routineId,
      userId
    );
  }

  getExercises(): Exercise[] {
    return [...this.exercises];
  }
}
