# Assignment 4 - Extended Traceability Table

| Functional Requirement | Use Case | Classes | Components | Diagrams | Code |
|---|---|---|---|---|---|
| FR1: Basketball selection | Access Sport-Specific Warm-Up Routine | Sport, WarmUpRoutine | WarmUpUI, RoutineService | Use Case, Class, Sequence, Activity | WarmUpUI/WarmUpUI.tsx: selectSport(), requestWarmUpRoutine(); RoutineService/RoutineService.ts: getSportById(), getRoutineBySport() |
| FR2: Exercise videos and synchronized timers | Access Sport-Specific Warm-Up Routine | Exercise, WarmUpRoutine, VideoPlayer | WarmUpUI, RoutineService, SessionService | Use Case, Class, Sequence, Activity | WarmUpUI/WarmUpUI.tsx: selectExercise(), nextExercise(); WarmUpUI/VideoPlayer.ts: playVideo(). Partial: video playback and countdown timer not yet implemented. |
| FR3: Save completed warm-up | Track Warm-Up History | User, WarmUpSession | SessionService, WarmUpRepository | Use Case, Class | SessionService/WarmUpSession.ts: complete(); SessionService/SessionService.ts: saveCompletedSession(); WarmUpRepository/WarmUpRepository.ts: saveSession(). In-memory storage only. |
| FR4: Network error message | Access Sport-Specific Warm-Up Routine | Not modeled as a domain class | WarmUpUI, RoutineService | Sequence | WarmUpUI/WarmUpUI.tsx: selectSport(). |
| FR5: Trainer shareable link | Generate Shareable Warm-Up Link | Trainer, WarmUpRoutine | AccountService, RoutineService | Use Case, Class | Not yet |
| FR6: Promotional code validation | Validate Promotional Code / Register Account | User, PromoCode | AccountService, WarmUpRepository | Use Case, Class | Not yet |
