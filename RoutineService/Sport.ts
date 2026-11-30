import { WarmUpRoutine } from "./WarmUpRoutine";

export class Sport {
  constructor(
    public sportId: string,
    public name: string,
    private routines: WarmUpRoutine[] = []
  ) {}

  listRoutines(): WarmUpRoutine[] {
    return [...this.routines];
  }
}
