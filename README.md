# Warm-Up Guide App

## Run the app

1. Install Node.js LTS.
2. Clone this repository.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npx expo start`.
6. Scan the QR code with Expo Go, or press `w` to run the web version.

## Core use case

Access Sport-Specific Warm-Up Routine.

Main flow:
1. Open the application.
2. Open Sports Selection.
3. View sport details.
4. Select Basketball.
5. Request the Basketball warm-up routine.
6. View the routine exercises.
7. Select an exercise.
8. View the exercise demonstration and timer.
9. Continue through the routine.
10. Complete the routine and save the session.

Exception flow:
If the device loses network connectivity while content is loading, the app shows:
"Network error. Please try again."

## Not built yet

- Trainer shareable links
- Gym promotional-code registration flow
- Full authentication
- Firebase persistence
- Production exercise videos

## Troubleshooting

If Expo Go displays a version compatibility error, check whether the Expo SDK used by the project is compatible with the installed version of Expo Go. The mobile application may update automatically while the project's dependencies remain unchanged. Update the project dependencies if necessary and restart the Expo development server.
