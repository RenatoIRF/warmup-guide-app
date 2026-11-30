export class Exercise {
  constructor(
    public exerciseId: string,
    public name: string,
    public durationSeconds: number,
    public videoUrl: string,
    public instructions: string
  ) {}

  getDemonstration(): string {
    return this.videoUrl;
  }
}
