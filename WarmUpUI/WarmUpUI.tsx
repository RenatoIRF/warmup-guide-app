import { useMemo, useState } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  ScrollView
} from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { RoutineService } from "../RoutineService/RoutineService";
import { SessionService } from "../SessionService/SessionService";
import { WarmUpRepository } from "../WarmUpRepository/WarmUpRepository";
import { WarmUpRoutine } from "../RoutineService/WarmUpRoutine";
import { Exercise } from "../RoutineService/Exercise";
import { VideoPlayer } from "./VideoPlayer";

type Screen = "home" | "sport" | "routine" | "exercise" | "complete";

export default function WarmUpUI() {
  const repository = useMemo(() => new WarmUpRepository(), []);
  const routineService = useMemo(() => new RoutineService(repository), [repository]);
  const sessionService = useMemo(() => new SessionService(repository), [repository]);
  const videoPlayer = useMemo(() => new VideoPlayer(), []);

  const [screen, setScreen] = useState<Screen>("home");
  const [routine, setRoutine] = useState<WarmUpRoutine | null>(null);
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [error, setError] = useState("");

  const selectSport = async (sportId: string) => {
    setError("");
    const state = await NetInfo.fetch();

    if (!state.isConnected) {
      setError("Network error. Please try again.");
      return;
    }

    const sport = routineService.getSportById(sportId);

    if (!sport) {
      setError("Sport not found.");
      return;
    }

    setScreen("sport");
  };

  const requestWarmUpRoutine = (sportId: string) => {
    const selectedRoutine = routineService.getRoutineBySport(sportId);

    if (!selectedRoutine) {
      setError("No routine available for this sport.");
      return;
    }

    setRoutine(selectedRoutine);
    setScreen("routine");
  };

  const selectExercise = (exerciseId: string) => {
    const selectedExercise = routineService.getExerciseById(exerciseId);

    if (!selectedExercise) {
      setError("Exercise not found.");
      return;
    }

    videoPlayer.playVideo(selectedExercise.videoUrl);
    setExercise(selectedExercise);
    setScreen("exercise");
  };

  const nextExercise = () => {
    if (!routine) return;

    const nextIndex = exerciseIndex + 1;

    if (nextIndex < routine.exercises.length) {
      setExerciseIndex(nextIndex);
      selectExercise(routine.exercises[nextIndex].exerciseId);
      return;
    }

    const session = routine.startSession("demo-user");
    session.complete();
    sessionService.saveCompletedSession(session);
    setScreen("complete");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Warm-Up Guide</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {screen === "home" && (
          <TouchableOpacity style={styles.button} onPress={() => selectSport("basketball")}>
            <Text style={styles.buttonText}>Select Basketball</Text>
          </TouchableOpacity>
        )}

        {screen === "sport" && (
          <View style={styles.card}>
            <Text style={styles.heading}>Basketball</Text>
            <Text style={styles.item}>Sport selected successfully.</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => requestWarmUpRoutine("basketball")}
            >
              <Text style={styles.buttonText}>View Warm-Up Routine</Text>
            </TouchableOpacity>
          </View>
        )}

        {screen === "routine" && routine && (
          <View style={styles.card}>
            <Text style={styles.heading}>{routine.title}</Text>
            {routine.getExercises().map((item, index) => (
              <TouchableOpacity
                key={item.exerciseId}
                style={styles.button}
                onPress={() => {
                  setExerciseIndex(index);
                  selectExercise(item.exerciseId);
                }}
              >
                <Text style={styles.buttonText}>{item.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {screen === "exercise" && exercise && (
          <View style={styles.card}>
            <Text style={styles.heading}>{exercise.name}</Text>
            <Text style={styles.item}>{exercise.instructions}</Text>
            <Text style={styles.item}>{exercise.getDemonstration()}</Text>
            <Text style={styles.timer}>{exercise.durationSeconds} seconds</Text>
            <TouchableOpacity style={styles.button} onPress={nextExercise}>
              <Text style={styles.buttonText}>Next Exercise</Text>
            </TouchableOpacity>
          </View>
        )}

        {screen === "complete" && (
          <View style={styles.card}>
            <Text style={styles.heading}>Warm-Up Complete</Text>
            <Text style={styles.item}>Session saved to training history.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111" },
  content: { flexGrow: 1, padding: 24, justifyContent: "center" },
  title: { color: "white", fontSize: 32, textAlign: "center", marginBottom: 24 },
  heading: { color: "white", fontSize: 22, marginBottom: 16 },
  item: { color: "#ddd", fontSize: 16, marginBottom: 12 },
  timer: { color: "white", fontSize: 28, marginVertical: 20 },
  error: { color: "#ff8080", fontSize: 16, textAlign: "center", marginBottom: 16 },
  card: { borderWidth: 1, borderColor: "#555", padding: 20, borderRadius: 8 },
  button: { backgroundColor: "#fff", padding: 14, borderRadius: 6, marginTop: 12 },
  buttonText: { color: "#111", textAlign: "center", fontSize: 16 }
});
