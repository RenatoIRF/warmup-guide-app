import { Sport } from "../RoutineService/Sport";
import { WarmUpRoutine } from "../RoutineService/WarmUpRoutine";
import { Exercise } from "../RoutineService/Exercise";
import { WarmUpSession } from "../SessionService/WarmUpSession";

export class WarmUpRepository {
  private sessions: WarmUpSession[] = [];

  private exercises: Exercise[] = [
    new Exercise("ex1", "Jumping Jacks", 30, "video://jumping-jacks", "Move continuously at a controlled pace."),
    new Exercise("ex2", "Lateral Slides", 30, "video://lateral-slides", "Stay low and move side to side."),
    new Exercise("ex3", "Ankle Mobility", 30, "video://ankle-mobility", "Move each ankle through a comfortable range.")
  ];

  private routine = new WarmUpRoutine(
    "basketball-15",
    "15-Minute Basketball Warm-Up",
    this.exercises
  );

  private sport = new Sport("basketball", "Basketball", [this.routine]);

  getSportById(sportId: string): Sport | null {
    return this.sport.sportId === sportId ? this.sport : null;
  }

  getRoutineBySport(sportId: string): WarmUpRoutine | null {
    return this.sport.sportId === sportId ? this.routine : null;
  }

  getExerciseById(exerciseId: string): Exercise | null {
    return this.exercises.find(exercise => exercise.exerciseId === exerciseId) ?? null;
  }

  saveSession(session: WarmUpSession): void {
    this.sessions.push(session);
  }
}
