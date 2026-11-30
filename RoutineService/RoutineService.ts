import { WarmUpRepository } from "../WarmUpRepository/WarmUpRepository";
import { Sport } from "./Sport";
import { WarmUpRoutine } from "./WarmUpRoutine";
import { Exercise } from "./Exercise";

export class RoutineService {
  constructor(private repository: WarmUpRepository) {}

  getSportById(sportId: string): Sport | null {
    return this.repository.getSportById(sportId);
  }

  getRoutineBySport(sportId: string): WarmUpRoutine | null {
    return this.repository.getRoutineBySport(sportId);
  }

  getExerciseById(exerciseId: string): Exercise | null {
    return this.repository.getExerciseById(exerciseId);
  }
}
