Functional Requirement 
Use Case 
Class(es) 
Component(s)
Diagram(s) 
Code: 
FR1: Display Sports Selection menu and allow Basketball selection 
Access Sport-Specific Warm-Up Routine 
Sport, WarmUpRoutine 
WarmUpUI,
RoutineService


Use Case, Class, Sequence, Activity 
WarmUpUI/WarmUpUI.tsx → selectSport(), requestWarmUpRoutine()
RoutineService/RoutineService.ts → getSportById(), getRoutineBySport() 
FR2: Show exercise videos in sequence with synchronized timers 
Access Sport-Specific Warm-Up Routine 
Exercise, WarmUpRoutine, VideoPlayer  
WarmUpUI,
RoutineService,
SessionService
Use Case, Class, Sequence, Activity 
WarmUpUI/WarmUpUI.tsx → selectExercise(), nextExercise()
WarmUpUI/VideoPlayer.ts → playVideo()
(Partial: actual video playback and countdown timer not yet implemented.) 
FR3: Save completed warm-up to training history 
Track Warm-Up History 
User, WarmUpSession 
SessionService,
WarmUpRepository
Use Case, Class 
SessionService/WarmUpSession.ts → complete()
SessionService/SessionService.ts → saveCompletedSession()
WarmUpRepository/WarmUpRepository.ts → saveSession()
(In-memory storage only.) 
FR4: Display connection-lost message during online loading 
Access Sport-Specific Warm-Up Routine 
Not modeled as domain class (network failure is system behavior) 
WarmUpUI,
RoutineService
Sequence 
WarmUpUI/WarmUpUI.tsx → selectSport() 
FR5: Trainer generates unique shareable routine link 
Generate Shareable Warm-Up Link 
Trainer, WarmUpRoutine 
AccountService,
RoutineService
Use Case, Class 
Not yet 
FR6: Validate gym partner promo code during registration 
Validate Promotional Code / Register Account 
User, PromoCode 
AccountService,
WarmUpRepository
Use Case, Class 
Not yet 







