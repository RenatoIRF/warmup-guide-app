export class WarmUpSession {
  constructor(
    public sessionId: string,
    public status: string,
    public completedAt: Date | null,
    public currentExerciseIndex: number,
    public routineId: string,
    public userId: string
  ) {}

  start(): void {
    this.status = "IN_PROGRESS";
  }

  advanceExercise(): boolean {
    this.currentExerciseIndex += 1;
    return true;
  }

  complete(): void {
    this.status = "COMPLETED";
    this.completedAt = new Date();
  }
}
